import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { marqueeItems } from "../constants";

const wrap = (min, max, v) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

const Row = ({ hidden }) => (
  <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
    {marqueeItems.map((item) => (
      <li key={item} className="flex items-center">
        <span className="display px-6 text-[clamp(1.75rem,4vw,3.5rem)] md:px-10">{item}</span>
        <span aria-hidden className="serif-accent text-[clamp(1.75rem,4vw,3.5rem)]">
          ✳
        </span>
      </li>
    ))}
  </ul>
);

/**
 * Accent band of tools. Drifts on its own; scrolling speeds it up, flips its
 * direction with the scroll direction and skews it with the scroll speed.
 */
const Marquee = ({ baseVelocity = -2.2 }) => {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const skewX = useTransform(velocity, [-2500, 2500], [10, -10]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    let move = direction.current * baseVelocity * (delta / 1000);
    move += move * Math.abs(f);
    baseX.set(baseX.get() + move);
  });

  return (
    <section aria-label="Tools I work with" className="relative z-10 overflow-hidden border-y border-ink bg-accent py-5 text-ink md:py-7">
      <motion.div className="flex w-max" style={{ x, skewX: reduce ? 0 : skewX }}>
        <Row />
        <Row hidden />
      </motion.div>
    </section>
  );
};

export default Marquee;
