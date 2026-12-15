import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import SectionHead from "../components/SectionHead";
import { metrics } from "../constants";

const fmt = (v) => Math.round(v).toLocaleString("en-US");

const Count = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) {
      ref.current.textContent = fmt(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = fmt(v);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return <span ref={ref}>{fmt(value)}</span>;
};

/** Inverted ink band with the numbers behind the work. */
const Metrics = () => (
  <section aria-label="By the numbers" className="gutter mt-24 bg-ink py-20 text-paper md:mt-40 md:py-32">
    <SectionHead
      dark
      index="02"
      label="By the numbers"
      title={[
        <>
          Results, <span className="serif-accent text-accent">not</span> adjectives
        </>,
      ]}
    />
    <dl className="grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-2">
      {metrics.map((m) => (
        <div key={m.label} className="flex flex-col-reverse border-t border-paper/25 pt-6">
          <dt className="mt-4 max-w-[26ch] text-lg leading-snug text-paper/75">{m.label}</dt>
          <dd className="display whitespace-nowrap text-[clamp(3.5rem,8.5vw,9rem)] text-accent">
            {m.prefix}
            <Count value={m.value} />
            {m.suffix}
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Metrics;
