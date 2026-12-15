import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import MaskText from "../components/MaskText";
import SectionHead from "../components/SectionHead";
import { ProjectCardStacked, ProjectCardWide } from "../components/projects/ProjectCard";
import { profile, projects } from "../constants";

const useMedia = (query) => {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useLayoutEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatch(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return match;
};

/** Each card turns in 3D depending on how far it is from the middle of the screen. */
const WideCard = ({ p, x }) => {
  const ref = useRef(null);
  const offset = (v) => {
    const el = ref.current;
    if (!el) return 0;
    const center = el.offsetLeft + el.offsetWidth / 2 + v - window.innerWidth / 2;
    return Math.max(-1, Math.min(1, center / window.innerWidth));
  };
  const rotateY = useTransform(x, (v) => offset(v) * -28);
  const scale = useTransform(x, (v) => 1 - Math.abs(offset(v)) * 0.12);
  const opacity = useTransform(x, (v) => 1 - Math.abs(offset(v)) * 0.55);

  return (
    <ProjectCardWide
      cardRef={ref}
      p={p}
      total={projects.length}
      style={{ rotateY, scale, opacity, transformPerspective: 1600 }}
    />
  );
};

const Intro = () => (
  <div className="flex w-[min(38vw,560px)] shrink-0 flex-col justify-center">
    <p className="label border-t border-line pt-4">(01) Selected work</p>
    <MaskText
      as="h2"
      className="display mt-6 text-[clamp(3rem,6.5vw,7.5rem)]"
      lines={[<>Things</>, <>I've</>, <span className="serif-accent text-accent">built.</span>]}
    />
    <p className="mt-8 max-w-[34ch] text-lg leading-relaxed text-ink-soft">
      Live products and production systems. Drag the screens, or keep scrolling to move through the work.
    </p>
    <p className="label mt-10 flex items-center gap-3 text-ink">
      Scroll
      <motion.span
        aria-hidden
        className="inline-block text-base"
        animate={{ x: [0, 10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        →
      </motion.span>
    </p>
  </div>
);

const Pinned = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(0);

  useLayoutEffect(() => {
    const measure = () => setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const rawX = useTransform(scrollYProgress, (v) => -v * distance);
  const x = useSpring(rawX, { stiffness: 140, damping: 30, mass: 0.35 });

  useMotionValueEvent(scrollYProgress, "change", (v) => setCurrent(Math.min(projects.length, Math.round(v * projects.length))));

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label="Selected work"
      className="relative"
      style={{ height: `calc(${distance}px + 100vh)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden pt-20">
        <motion.div ref={trackRef} style={{ x }} className="gutter flex min-h-0 w-max flex-1 items-center gap-[6vw] pr-[8vw]">
          <Intro />
          {projects.map((p) => (
            <WideCard key={p.id} p={p} x={x} />
          ))}
          <div className="flex w-[24vw] shrink-0 flex-col items-start justify-center gap-6">
            <p className="display text-5xl">
              More on <span className="serif-accent">GitHub</span>
            </p>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              github.com/anas7310 ↗
            </a>
          </div>
        </motion.div>

        <div className="gutter flex items-center gap-6 pb-6 pt-2">
          <p className="label w-24 text-ink">
            {String(Math.max(current, 1)).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </p>
          <div className="relative h-px flex-1 bg-line">
            <motion.div className="absolute inset-0 origin-left bg-ink" style={{ scaleX: scrollYProgress }} />
          </div>
          <p className="label hidden w-40 text-right xl:block">Scroll to explore</p>
        </div>
      </div>
    </section>
  );
};

const Stacked = () => (
  <section id="work" className="gutter scroll-mt-20 pt-24">
    <SectionHead
      index="01"
      label="Selected work"
      aside={`${projects.length} projects`}
      title={[
        <>
          Things I've <span className="serif-accent">built</span>
        </>,
      ]}
    />
    <div className="flex flex-col gap-10">
      {projects.map((p) => (
        <ProjectCardStacked key={p.id} p={p} total={projects.length} />
      ))}
    </div>
    <div className="mt-10 flex justify-end">
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-draw text-lg font-semibold">
        More on GitHub ↗
      </a>
    </div>
  </section>
);

const Work = () => {
  const wide = useMedia("(min-width: 1024px) and (min-height: 640px)");
  return wide ? <Pinned /> : <Stacked />;
};

export default Work;
