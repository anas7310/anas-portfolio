import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import Carousel from "./Carousel";

const stages = {
  paper: { bg: "bg-[#E4DDCF]", dark: false },
  ink: { bg: "bg-ink", dark: true },
  accent: { bg: "bg-accent", dark: false },
};

export const StatusTag = ({ status }) => (
  <span className="label inline-flex items-center gap-2 text-ink">
    <span aria-hidden className={`size-2 rounded-full ${status === "Live" ? "animate-pulse bg-accent" : "bg-ink"}`} />
    {status}
  </span>
);

/** Stage that tilts toward the pointer, with a moving glare. Static on touch screens. */
const TiltStage = ({ stage, children }) => {
  const ref = useRef(null);
  const spring = { stiffness: 180, damping: 22, mass: 0.6 };
  const rx = useSpring(0, spring);
  const ry = useSpring(0, spring);
  const gx = useMotionValue(50);
  const gy = useMotionValue(30);
  const glare = useMotionTemplate`radial-gradient(520px circle at ${gx}% ${gy}%, rgba(255,255,255,0.22), transparent 45%)`;

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 10);
    rx.set(-py * 8);
    gx.set((px + 0.5) * 100);
    gy.set((py + 0.5) * 100);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div ref={ref} className="h-full" style={{ perspective: 1200 }} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`relative h-full overflow-hidden rounded-2xl ${stage.bg}`}
      >
        {children}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glare }} />
      </motion.div>
    </div>
  );
};

const Info = ({ p, total, compact }) => (
  <div className="flex h-full flex-col">
    <div className="flex items-center justify-between">
      <p className="label text-ink">
        {p.id} / {String(total).padStart(2, "0")}
      </p>
      <StatusTag status={p.status} />
    </div>
    <div className={compact ? "mt-5" : "mt-auto"}>
      <p className="label mb-3">{p.kind}</p>
      <h3 className="display text-[clamp(2.2rem,3.6vw,4rem)]">{p.title}</h3>
      <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink-soft">{p.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
        {p.tags.map((t) => (
          <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink">
            {t}
          </li>
        ))}
      </ul>
      {p.href && (
        <a
          href={p.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ink mt-7"
          aria-label={`Visit ${p.title} live site`}
        >
          Visit live site <span aria-hidden>↗</span>
        </a>
      )}
    </div>
  </div>
);

/** Desktop card: carousel stage left, details right. `style` carries the scroll-driven 3D. */
export const ProjectCardWide = ({ p, total, style, cardRef }) => {
  const stage = stages[p.stage] ?? stages.paper;
  return (
    <motion.article
      ref={cardRef}
      style={style}
      className="grid h-[min(78vh,760px)] w-[min(84vw,1240px)] shrink-0 grid-cols-12 gap-8 rounded-[2rem] border border-ink bg-paper p-6 shadow-[0_50px_100px_-50px_rgba(18,18,18,0.45)]"
    >
      <div className="col-span-7 flex min-h-0 flex-col">
        <div className="min-h-0 flex-1">
          <TiltStage stage={stage}>
            <Carousel slides={p.slides} title={p.title} dark={stage.dark} controlsClassName="absolute inset-x-5 bottom-3 z-10" />
          </TiltStage>
        </div>
      </div>
      <div className="col-span-5 py-2 pr-2">
        <Info p={p} total={total} />
      </div>
    </motion.article>
  );
};

/** Mobile/tablet card: stacked, tips in on scroll. */
export const ProjectCardStacked = ({ p, total }) => {
  const stage = stages[p.stage] ?? stages.paper;
  return (
    <motion.article
      initial={{ opacity: 0, rotateX: 18, y: 80 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1200, transformOrigin: "50% 100%" }}
      className="rounded-[1.5rem] border border-ink bg-paper p-4 sm:p-6"
    >
      <div className={`aspect-[4/3.4] overflow-hidden rounded-xl sm:aspect-[16/11] ${stage.bg}`}>
        <Carousel slides={p.slides} title={p.title} dark={stage.dark} controlsClassName="px-3 pb-1" />
      </div>
      <div className="mt-6">
        <Info p={p} total={total} compact />
      </div>
    </motion.article>
  );
};
