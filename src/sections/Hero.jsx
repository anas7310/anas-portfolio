import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { LuIdCard } from "react-icons/lu";
import MaskText from "../components/MaskText";
import { useProfileCard } from "../components/profile/context";
import { heroFacts as facts, profile } from "../constants";

const HeroScene = lazy(() => import("../components/hero/HeroScene"));

const ease = [0.22, 1, 0.36, 1];

/** Skip the WebGL background for data-saver users and very low-end devices. */
const canAffordScene = () => {
  const c = navigator.connection;
  if (c?.saveData || /(^|-)2g$/.test(c?.effectiveType ?? "")) return false;
  return (navigator.hardwareConcurrency ?? 4) > 2;
};

/** Load the 3D chunk once the page has painted and the browser is idle. */
const useIdleScene = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!canAffordScene()) return;
    const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 600));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const id = idle(() => setReady(true), { timeout: 1800 });
    return () => cancel(id);
  }, []);
  return ready;
};

/** If WebGL is unavailable the background just doesn't render. */
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const ScrollBadge = () => (
  <a
    href="#work"
    aria-label="Scroll to selected work"
    className="group relative flex size-28 shrink-0 items-center justify-center md:size-36"
  >
    <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full" aria-hidden>
      <defs>
        <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
      </defs>
      <text className="fill-ink font-mono text-[8.4px] uppercase tracking-[0.3em]">
        <textPath href="#circle">Selected work · Selected work ·</textPath>
      </text>
    </svg>
    <span className="flex size-12 items-center justify-center rounded-full bg-accent text-xl transition-transform duration-300 group-hover:translate-y-1 md:size-14">
      ↓
    </span>
  </a>
);

const Hero = () => {
  const year = new Date().getFullYear();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const sceneReady = useIdleScene();
  const { open: openProfile } = useProfileCard();

  // 0 at the top of the page, 1 when the hero has scrolled away
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const headY = useTransform(progress, [0, 1], ["0%", "-35%"]);
  const headScale = useTransform(progress, [0, 1], [1, 0.92]);
  const veil = useTransform(progress, [0, 1], [0, 0.6]);

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-dvh flex-col overflow-hidden">
      {/* 3D background */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: sceneReady ? 1 : 0 }}
        transition={{ duration: 1.6, delay: 0.3 }}
      >
        {sceneReady && (
          <SceneBoundary>
            <Suspense fallback={null}>
              <HeroScene progress={progress} active={inView} reduce={reduce} />
            </Suspense>
          </SceneBoundary>
        )}
      </motion.div>
      {/* keeps the headline readable over the dots */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_28%_45%,var(--color-paper)_20%,transparent_75%),radial-gradient(ellipse_45%_30%_at_20%_88%,var(--color-paper)_30%,transparent_80%)] max-md:bg-[linear-gradient(to_bottom,var(--color-paper)_35%,color-mix(in_srgb,var(--color-paper)_82%,transparent)_75%,transparent)]"
      />
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-paper" style={{ opacity: veil }} />

      <div className="gutter flex flex-1 flex-col pb-8 pt-24 md:pt-28">
        <motion.div
          className="flex items-baseline justify-between border-t border-ink pt-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease }}
        >
          <p className="label text-ink">
            Portfolio — {profile.since}/{String(year).slice(2)}
          </p>
          <p className="label hidden lg:block">{profile.focus}</p>
          <p className="label text-ink">{profile.location}</p>
        </motion.div>

        <motion.div
          className="flex flex-1 origin-left flex-col justify-center py-8 md:py-10"
          style={{ y: headY, scale: headScale }}
        >
          <MaskText
            as="h1"
            inView={false}
            delay={0.15}
            className="display text-[clamp(2.6rem,min(8vw,13vh),10rem)]"
            lines={[
              <>I build software</>,
              <>
                that <span className="serif-accent text-accent">thinks,</span>{" "}
                <span className="serif-accent">connects</span>
              </>,
              <>
                &amp; ships<span className="text-accent">.</span>
              </>,
            ]}
          />
        </motion.div>

        <div>
          <motion.div
            className="grid grid-cols-1 items-end gap-8 border-t border-line pt-6 md:grid-cols-12"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.7 }}
          >
            <div className="md:col-span-5">
              <p className="max-w-[38ch] text-lg leading-relaxed text-ink-soft md:text-xl">
                I'm <strong className="font-semibold text-ink">{profile.name}</strong>, a full-stack developer in Doha. I
                build AI agents and RAG apps, wire platforms together, and turn messy business processes into software
                people use every day.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#work" className="btn btn-ink">
                  See selected work <span aria-hidden>→</span>
                </a>
                <button type="button" onClick={openProfile} className="btn btn-ghost bg-paper/70 backdrop-blur-sm">
                  <LuIdCard className="size-5" aria-hidden /> Profile card
                </button>
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex min-h-12 items-center px-2 font-semibold">
                  Résumé ↗
                </a>
              </div>
            </div>

            <dl className="grid grid-cols-3 gap-4 md:col-span-4 md:col-start-7">
              {facts.map(([value, label]) => (
                <div key={label} className="border-l border-line pl-4">
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-2xl font-bold tracking-tight md:text-3xl">{value}</dd>
                  <dd className="mt-1 text-sm leading-snug text-ink-soft">{label}</dd>
                </div>
              ))}
            </dl>

            <div className="hidden justify-end md:col-span-2 md:col-start-11 md:flex">
              <ScrollBadge />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
