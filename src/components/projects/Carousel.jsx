import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { BrowserFrame, Fit, PhoneFrame } from "./Frames";
import { ApprovalMock, CallMock, OcrMock, RagMock } from "./Mocks";

const mocks = { rag: RagMock, approval: ApprovalMock, ocr: OcrMock, call: CallMock };

const ease = [0.22, 1, 0.36, 1];
const AUTOPLAY_MS = 5000;

const Slide = ({ slide }) => {
  if (slide.type === "mock") {
    const Mock = mocks[slide.mock];
    return (
      <div role="img" aria-label={slide.alt} className="h-full w-full">
        <Mock />
      </div>
    );
  }
  if (slide.type === "browser")
    return (
      <Fit className="p-[4%]">
        <BrowserFrame url={slide.url}>
          <img src={slide.src} alt={slide.alt} draggable={false} decoding="async" className="h-full w-full object-cover object-top" />
        </BrowserFrame>
      </Fit>
    );
  if (slide.type === "phone")
    return (
      <Fit className="p-[4%]">
        <PhoneFrame>
          <img src={slide.src} alt={slide.alt} draggable={false} decoding="async" className="h-full w-full object-cover object-top" />
        </PhoneFrame>
      </Fit>
    );
  return (
    <Fit className="p-[5%]">
      <img
        src={slide.src}
        alt={slide.alt}
        draggable={false} decoding="async"
        className="max-h-full max-w-full rounded-xl object-contain shadow-[0_40px_80px_-30px_rgba(18,18,18,0.5)]"
      />
    </Fit>
  );
};

const variants = {
  enter: (d) => ({ x: d > 0 ? "55%" : "-55%", rotateY: d > 0 ? -28 : 28, opacity: 0, scale: 0.88 }),
  center: { x: "0%", rotateY: 0, opacity: 1, scale: 1 },
  exit: (d) => ({ x: d > 0 ? "-55%" : "55%", rotateY: d > 0 ? 28 : -28, opacity: 0, scale: 0.88 }),
};

/**
 * 3D slide carousel: autoplay while on screen (paused on hover/focus and for reduced motion),
 * drag/swipe, arrows and dots.
 */
const Carousel = ({ slides, title, dark = false, controlsClassName = "" }) => {
  const n = slides.length;
  const [[index, dir], setState] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();

  const go = useCallback((d) => setState(([i]) => [(i + d + n) % n, d]), [n]);
  const goTo = (i) => setState(([cur]) => [i, i > cur ? 1 : -1]);

  useEffect(() => {
    if (n < 2 || !inView || paused || reduce) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, inView, paused, reduce, n, go]);

  const btn = `grid size-11 place-items-center rounded-full border transition-colors ${
    dark ? "border-paper/40 text-paper hover:bg-paper hover:text-ink" : "border-ink text-ink hover:bg-ink hover:text-paper"
  }`;

  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title}: screens`}
      className="flex h-full w-full flex-col"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative min-h-0 flex-1 overflow-hidden" style={{ perspective: 1400 }}>
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.8, ease }}
            drag={n > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, { offset, velocity }) => {
              if (offset.x < -60 || velocity.x < -500) go(1);
              else if (offset.x > 60 || velocity.x > 500) go(-1);
            }}
            className={`absolute inset-0 ${n > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${n}`}
          >
            <Slide slide={slides[index]} />
          </motion.div>
        </AnimatePresence>
      </div>

      {n > 1 && (
        <div className={`flex items-center justify-between gap-4 pt-4 ${controlsClassName}`}>
          <div className="flex items-center gap-1">
            {slides.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show screen ${i + 1}: ${s.alt}`}
                aria-current={i === index}
                className="grid h-11 w-8 place-items-center"
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === index ? `w-7 ${dark ? "bg-paper" : "bg-ink"}` : `w-1.5 ${dark ? "bg-paper/35" : "bg-ink/25"}`
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" className={btn} onClick={() => go(-1)} aria-label="Previous screen">
              ←
            </button>
            <button type="button" className={btn} onClick={() => go(1)} aria-label="Next screen">
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Carousel;
