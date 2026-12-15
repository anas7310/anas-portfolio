import{j as p,r as j}from"./react-Cn7sVCBC.js";import{C as T,u as W,B as H,a as F,V as v,b as R,P as z,M as i}from"./three-mJ9NQ6fd.js";const A=typeof window<"u"&&window.innerWidth<768,f=A?110:180,m=A?64:100,x=18,g=10,I=new v(18/255,18/255,18/255),L=new v(226/255,71/255,27/255),V=`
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
    vFade = smoothstep(${(x/2).toFixed(1)}, ${(x/2-3.5).toFixed(1)}, abs(p.x))
          * smoothstep(${(g/2).toFixed(1)}, ${(g/2-2.5).toFixed(1)}, abs(p.y));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.6 + aRand * 1.4 + uScroll * 1.6) * uPixelRatio * (9.0 / -mv.z);
  }
`,_=`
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
`,$=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};let d=null;const P=()=>{if(d)return d;const e=new Float32Array(f*m*3),t=new Float32Array(f*m);for(let r=0,l=0;l<m;l++)for(let s=0;s<f;s++,r++)e[r*3]=(s/(f-1)-.5)*x,e[r*3+1]=(l/(m-1)-.5)*g,t[r]=$(r);const o=new H;return o.setAttribute("position",new F(e,3)),o.setAttribute("aRand",new F(t,1)),d={geometry:o,uniforms:{uTime:{value:0},uScroll:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio,1.75)},uMouse:{value:new R(99,99)},uMouseStrength:{value:0},uInk:{value:I},uAccent:{value:L}},plane:new z,hit:new v,normal:new v,target:new R},d},k=({progress:e,reduce:t})=>{const o=j.useRef(),{geometry:r,uniforms:l}=P();return W((s,C)=>{const a=o.current;if(!a)return;const{uniforms:n,plane:y,hit:u,normal:S,target:b}=P(),{camera:w,raycaster:M,pointer:h}=s;t||(n.uTime.value+=Math.min(C,.05));const c=i.lerp(n.uScroll.value,e.get(),.08);n.uScroll.value=c,a.rotation.x=i.lerp(-1.15,-.3,c),a.rotation.z=i.lerp(0,-.12,c),a.position.y=i.lerp(-1.4,-.2,c),w.position.z=i.lerp(7,5.4,c),a.updateMatrixWorld(),S.set(0,0,1).transformDirection(a.matrixWorld),y.setFromNormalAndCoplanarPoint(S,a.getWorldPosition(u)),M.setFromCamera(h,w),(h.x!==0||h.y!==0)&&M.ray.intersectPlane(y,u)?(a.worldToLocal(u),n.uMouse.value.lerp(b.set(u.x,u.y),.12),n.uMouseStrength.value=i.lerp(n.uMouseStrength.value,1,.05)):n.uMouseStrength.value=i.lerp(n.uMouseStrength.value,0,.05)}),p.jsx("points",{ref:o,geometry:r,children:p.jsx("shaderMaterial",{uniforms:l,vertexShader:V,fragmentShader:_,transparent:!0,depthWrite:!1})})},O=({progress:e,active:t,reduce:o})=>p.jsx(T,{flat:!0,linear:!0,dpr:[1,1.75],camera:{position:[0,0,7],fov:45},frameloop:t?o?"demand":"always":"never",gl:{antialias:!1,alpha:!0,powerPreference:"high-performance"},eventSource:typeof document<"u"?document.body:void 0,eventPrefix:"client","aria-hidden":!0,children:p.jsx(k,{progress:e,reduce:o})});export{O as default};
