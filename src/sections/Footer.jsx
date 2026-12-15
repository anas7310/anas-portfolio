import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { profile, socials } from "../constants";

const Footer = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["55%", "0%"]);

  return (
  <footer ref={ref} className="gutter mt-32 overflow-hidden border-t border-ink pb-6 pt-10 md:mt-48 md:pb-10">
    <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
      <p className="label text-ink md:col-span-4">
        © {new Date().getFullYear()} {profile.name}
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-6">
        {socials.map((s) => (
          <li key={s.name}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex min-h-11 items-center font-semibold">
              {s.name} ↗
            </a>
          </li>
        ))}
      </ul>
      <a href="#top" className="link-draw inline-flex min-h-11 items-center font-semibold md:col-span-2 md:justify-self-end">
        Back to top ↑
      </a>
    </div>

    <motion.p
      aria-hidden
      style={{ y }}
      className="display mt-12 whitespace-nowrap pb-[0.06em] text-center tracking-[-0.06em] text-[clamp(2.5rem,13.4vw,16rem)] leading-[0.9]"
    >
      Anas Yar Khan<span className="text-accent">.</span>
    </motion.p>
  </footer>
  );
};

export default Footer;
