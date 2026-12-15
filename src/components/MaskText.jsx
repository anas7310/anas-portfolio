import { motion } from "motion/react";

const line = {
  hidden: { y: "105%" },
  show: (d) => ({ y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: d } }),
};

/**
 * Reveals each line by sliding it up from behind a mask.
 * `lines` is an array of React nodes, one per visual line.
 * The outer element is what's observed: the inner spans start clipped, so
 * observing them directly can report "never visible".
 */
const MaskText = ({ lines, as = "div", className = "", delay = 0, inView = true }) => {
  const Tag = motion[as];
  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, amount: 0.2 } }
    : { animate: "show" };

  return (
    <Tag className={className} initial="hidden" {...trigger}>
      {lines.map((content, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span className="block" variants={line} custom={delay + i * 0.09}>
            {content}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

export default MaskText;
