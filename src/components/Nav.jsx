import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { LuIdCard } from "react-icons/lu";
import { navLinks, profile } from "../constants";
import { useProfileCard } from "./profile/context";

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { open: openProfile } = useProfileCard();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="btn btn-ink fixed left-4 top-4 z-[200] -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>

      <header
        className={`gutter fixed inset-x-0 top-0 z-[100] transition-[background-color,border-color] duration-300 ${
          scrolled || open
            ? "border-b border-line bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-accent"
          style={{ scaleX: progress }}
        />
        <div className="flex h-16 items-center justify-between md:h-20">
          <a href="#top" className="font-display text-lg font-extrabold tracking-tight" aria-label="Anas Yar Khan, home">
            AYK<span className="text-accent">.</span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {navLinks.map(({ name, link }) => (
                <li key={name}>
                  <a href={link} className="link-draw py-2 text-[0.95rem] font-medium">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openProfile}
              className="btn btn-ghost hidden min-h-11 px-4 md:inline-flex"
              aria-label="Open my profile card"
            >
              <LuIdCard className="size-5" aria-hidden />
              <span className="hidden lg:inline">Profile card</span>
            </button>
            <a href="#contact" className="btn btn-ink hidden min-h-11 md:inline-flex">
              Get in touch
            </a>
            <button
              type="button"
              className="flex size-11 items-center justify-center md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="gutter fixed inset-0 z-[90] flex flex-col justify-between bg-paper pb-10 pt-28 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col">
              {[...navLinks, { name: "Contact", link: "#contact" }].map(({ name, link }, i) => (
                <li key={name} className="rule">
                  <a
                    href={link}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline justify-between py-4 text-5xl"
                  >
                    {name}
                    <span className="label">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="btn btn-ink"
                onClick={(e) => {
                  setOpen(false);
                  openProfile(e);
                }}
              >
                <LuIdCard className="size-5" aria-hidden /> Profile card
              </button>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Résumé (PDF) ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
