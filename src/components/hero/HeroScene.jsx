/*
 * Hero background: a field of ~18k dots waving on the GPU.
 *  - pointer: a ripple follows the cursor across the field
 *  - scroll (progress 0..1 through the hero): the field tilts up to face you,
 *    waves grow, dots swell and warm toward the accent colour
 */
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// fewer dots on small screens: same look, a third of the work
const SMALL = typeof window !== "undefined" && window.innerWidth < 768;
const COLS = SMALL ? 110 : 180;
const ROWS = SMALL ? 64 : 100;
const W = 18;
const H = 10;

// raw sRGB values (Canvas runs with `flat linear`, so no colour conversion happens)
const INK = new THREE.Vector3(0x12 / 255, 0x12 / 255, 0x12 / 255);
const ACCENT = new THREE.Vector3(0xe2 / 255, 0x47 / 255, 0x1b / 255);

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  uniform float uMouseStrength;
  attribute float aRand;
  varying float vHeight;
  varying float vFade;
  varying float vRand;

  void main() {
    vec3 p = position;
    float t = uTime * 0.35;
    float amp = mix(0.32, 0.95, uScroll);

    float h = sin(p.x * 0.55 + t * 1.3) * 0.45
            + sin(p.y * 0.85 - t * 1.1) * 0.32
            + sin((p.x + p.y) * 0.33 + t * 0.7) * 0.55;
    h *= amp;

    float d = distance(p.xy, uMouse);
    h += exp(-d * d * 0.45) * sin(d * 3.2 - uTime * 3.4) * 0.75 * uMouseStrength;

    p.z += h;
    vHeight = h;
    vRand = aRand;
    vFade = smoothstep(${(W / 2).toFixed(1)}, ${(W / 2 - 3.5).toFixed(1)}, abs(p.x))
          * smoothstep(${(H / 2).toFixed(1)}, ${(H / 2 - 2.5).toFixed(1)}, abs(p.y));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.6 + aRand * 1.4 + uScroll * 1.6) * uPixelRatio * (9.0 / -mv.z);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uAccent;
  uniform float uScroll;
  varying float vHeight;
  varying float vFade;
  varying float vRand;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float a = smoothstep(0.5, 0.15, r);

    float warm = smoothstep(0.45, 1.1, vHeight) + uScroll * 0.75 * step(0.62, vRand);
    vec3 col = mix(uInk, uAccent, clamp(warm, 0.0, 1.0));
    gl_FragColor = vec4(col, a * vFade * mix(0.5, 0.85, uScroll));
  }
`;

// deterministic per-dot randomness (pure, so it is safe to compute anywhere)
const hash = (i) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/*
 * GPU buffers, shader uniforms and scratch maths objects. There is only ever one
 * hero scene, so they live at module level and are mutated per frame outside React.
 */
let scene = null;
const getScene = () => {
  if (scene) return scene;
  const pos = new Float32Array(COLS * ROWS * 3);
  const rand = new Float32Array(COLS * ROWS);
  for (let i = 0, y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++, i++) {
      pos[i * 3] = (x / (COLS - 1) - 0.5) * W;
      pos[i * 3 + 1] = (y / (ROWS - 1) - 0.5) * H;
      rand[i] = hash(i);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geometry.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
  scene = {
    geometry,
    uniforms: {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.75) },
      uMouse: { value: new THREE.Vector2(99, 99) },
      uMouseStrength: { value: 0 },
      uInk: { value: INK },
      uAccent: { value: ACCENT },
    },
    plane: new THREE.Plane(),
    hit: new THREE.Vector3(),
    normal: new THREE.Vector3(),
    target: new THREE.Vector2(),
  };
  return scene;
};

const Field = ({ progress, reduce }) => {
  const points = useRef();
  const { geometry, uniforms } = getScene();

  useFrame((state, delta) => {
    const pts = points.current;
    if (!pts) return;
    const { uniforms: u, plane, hit, normal, target } = getScene();
    const { camera, raycaster, pointer } = state;
    if (!reduce) u.uTime.value += Math.min(delta, 0.05);

    const s = THREE.MathUtils.lerp(u.uScroll.value, progress.get(), 0.08);
    u.uScroll.value = s;

    // scroll: tilt from a floor (-1.15 rad) toward facing the viewer, rise and come closer
    pts.rotation.x = THREE.MathUtils.lerp(-1.15, -0.3, s);
    pts.rotation.z = THREE.MathUtils.lerp(0, -0.12, s);
    pts.position.y = THREE.MathUtils.lerp(-1.4, -0.2, s);
    camera.position.z = THREE.MathUtils.lerp(7, 5.4, s);

    // pointer → field coordinates (ray against the field's plane)
    pts.updateMatrixWorld();
    normal.set(0, 0, 1).transformDirection(pts.matrixWorld);
    plane.setFromNormalAndCoplanarPoint(normal, pts.getWorldPosition(hit));
    raycaster.setFromCamera(pointer, camera);
    const active = pointer.x !== 0 || pointer.y !== 0;
    if (active && raycaster.ray.intersectPlane(plane, hit)) {
      pts.worldToLocal(hit);
      u.uMouse.value.lerp(target.set(hit.x, hit.y), 0.12);
      u.uMouseStrength.value = THREE.MathUtils.lerp(u.uMouseStrength.value, 1, 0.05);
    } else {
      u.uMouseStrength.value = THREE.MathUtils.lerp(u.uMouseStrength.value, 0, 0.05);
    }
  });

  return (
    <points ref={points} geometry={geometry}>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
      />
    </points>
  );
};

const HeroScene = ({ progress, active, reduce }) => (
  <Canvas
    flat
    linear
    dpr={[1, 1.75]}
    camera={{ position: [0, 0, 7], fov: 45 }}
    frameloop={active ? (reduce ? "demand" : "always") : "never"}
    gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    eventSource={typeof document !== "undefined" ? document.body : undefined}
    eventPrefix="client"
    aria-hidden
  >
    <Field progress={progress} reduce={reduce} />
  </Canvas>
);

export default HeroScene;
