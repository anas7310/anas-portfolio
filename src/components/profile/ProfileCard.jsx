import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  LuBot,
  LuBriefcase,
  LuCheck,
  LuCopy,
  LuDownload,
  LuLayers,
  LuMail,
  LuMapPin,
  LuPlug,
  LuWorkflow,
  LuX,
} from "react-icons/lu";
import { profile } from "../../constants";
import { ProfileCardContext } from "./context";

const skillIcons = { ai: LuBot, stack: LuLayers, plug: LuPlug, flow: LuWorkflow };
const ease = [0.22, 1, 0.36, 1];

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const Avatar = () =>
  profile.photo ? (
    <img
      src={profile.photo}
      alt={`Portrait of ${profile.name}`}
      width={96}
      height={96}
      className="size-20 rounded-full object-cover ring-2 ring-accent ring-offset-4 ring-offset-ink md:size-24"
    />
  ) : (
    <span
      aria-hidden
      className="grid size-20 place-items-center rounded-full bg-accent font-display text-2xl font-extrabold tracking-tight text-ink ring-2 ring-accent ring-offset-4 ring-offset-ink md:size-24 md:text-3xl"
    >
      AYK
    </span>
  );

const Row = ({ icon: Icon, label, children }) => (
  <div className="flex items-center gap-3">
    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper/10 text-accent">
      <Icon className="size-4" aria-hidden />
    </span>
    <div className="min-w-0">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/55">{label}</p>
      <div className="truncate text-[0.95rem] text-paper">{children}</div>
    </div>
  </div>
);

const Modal = ({ onClose }) => {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [copied, setCopied] = useState(false);

  // tilt + glare
  const spring = { stiffness: 160, damping: 20, mass: 0.6 };
  const rx = useSpring(0, spring);
  const ry = useSpring(0, spring);
  const gx = useMotionValue(30);
  const gy = useMotionValue(10);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgba(255,255,255,0.12), transparent 50%)`;

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 9);
    rx.set(-py * 7);
    gx.set((px + 0.5) * 100);
    gy.set((py + 0.5) * 100);
  };

  // focus, scroll lock, Esc, focus trap
  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex items-center justify-center overflow-y-auto p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="fixed inset-0 bg-ink/55 backdrop-blur-sm" onClick={onClose} aria-hidden />

      <div
        className="relative my-auto w-full max-w-[440px]"
        style={{ perspective: 1400 }}
        onPointerMove={onMove}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
      >
        {/* pointer tilt lives on this wrapper; the dialog inside owns the open/close animation */}
        <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-card-name"
          aria-describedby="profile-card-summary"
          initial={{ rotateX: -70, y: 60, opacity: 0, scale: 0.92 }}
          animate={{ rotateX: 0, y: 0, opacity: 1, scale: 1 }}
          exit={{ rotateX: 35, y: 40, opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, ease }}
          style={{ transformOrigin: "50% 100%" }}
          className="relative overflow-hidden rounded-[1.75rem] bg-ink text-paper shadow-[0_60px_120px_-40px_rgba(0,0,0,0.7)]"
        >
          <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glare }} />
          {/* accent strip */}
          <div aria-hidden className="h-2 bg-accent" />

          <div className="relative p-6 md:p-8">
            <div className="flex items-start justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">Profile card</p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close profile card"
                className="-mr-2 -mt-2 grid size-11 place-items-center rounded-full text-paper/80 transition-colors hover:bg-accent/15 hover:text-accent focus-visible:outline-paper"
              >
                <LuX className="size-5" aria-hidden />
              </button>
            </div>

            <div className="mt-2 flex items-center gap-5">
              <Avatar />
              <div>
                <h2 id="profile-card-name" className="font-display text-[1.75rem] font-extrabold leading-tight tracking-tight md:text-3xl">
                  {profile.name}
                </h2>
                <p className="mt-1 flex items-center gap-2 text-paper/75">
                  <LuBriefcase className="size-4 text-accent" aria-hidden />
                  {profile.role} · {profile.experience}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-paper/15 pt-5">
              <Row icon={LuMail} label="Email">
                <span className="flex items-center gap-2">
                  <a href={`mailto:${profile.email}`} className="link-draw truncate transition-colors hover:text-accent">
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className="grid size-9 shrink-0 place-items-center rounded-full text-paper/70 transition-colors hover:bg-accent/15 hover:text-accent focus-visible:outline-paper"
                  >
                    {copied ? <LuCheck className="size-4 text-accent" aria-hidden /> : <LuCopy className="size-4" aria-hidden />}
                  </button>
                  <span role="status" className="sr-only">
                    {copied ? "Email address copied" : ""}
                  </span>
                </span>
              </Row>
              <Row icon={LuMapPin} label="Based in">
                {profile.location}
              </Row>
            </div>

            <p id="profile-card-summary" className="mt-6 text-[0.95rem] leading-relaxed text-paper/80">
              {profile.summary}
            </p>

            <h3 className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">Key skills</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {profile.keySkills.map(({ icon, label, detail }, i) => {
                const Icon = skillIcons[icon];
                return (
                  <motion.li
                    key={label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.07, duration: 0.4, ease }}
                    className="rounded-xl bg-paper/[0.07] p-3"
                  >
                    <Icon className="size-5 text-accent" aria-hidden />
                    <p className="mt-2 text-sm font-semibold leading-snug">{label}</p>
                    <p className="mt-0.5 text-xs text-paper/60">{detail}</p>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-6 grid grid-cols-2 gap-2">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn justify-center bg-paper text-ink hover:bg-accent focus-visible:outline-paper"
              >
                <FaLinkedinIn className="size-4" aria-hidden /> LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn justify-center bg-paper text-ink hover:bg-accent focus-visible:outline-paper"
              >
                <FaGithub className="size-4" aria-hidden /> GitHub
              </a>
            </div>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-2 w-full justify-center border border-paper/30 text-paper hover:border-accent hover:bg-accent hover:text-ink focus-visible:outline-paper"
            >
              <LuDownload className="size-4" aria-hidden /> Résumé (PDF)
            </a>
          </div>
        </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

/** Provides `open()` to the app and renders the profile card dialog. */
export const ProfileCardProvider = ({ children }) => {
  // A link ending in #profile opens the card straight away.
  const [isOpen, setOpen] = useState(() => typeof window !== "undefined" && window.location.hash === "#profile");
  const returnTo = useRef(null);

  const open = useCallback((e) => {
    returnTo.current = e?.currentTarget ?? document.activeElement;
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    if (window.location.hash === "#profile") history.replaceState(null, "", window.location.pathname + window.location.search);
  }, []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <ProfileCardContext.Provider value={value}>
      {children}
      <AnimatePresence onExitComplete={() => returnTo.current?.focus?.()}>
        {isOpen && <Modal key="profile-card" onClose={close} />}
      </AnimatePresence>
    </ProfileCardContext.Provider>
  );
};
