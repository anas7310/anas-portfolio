/*
 * Animated illustrations for internal projects that can't be screenshotted.
 * Each replays while on screen and is labelled "Illustration".
 */
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { BrowserFrame, Fit, IllustrationTag, PhoneFrame } from "./Frames";

const ease = [0.22, 1, 0.36, 1];

/** Remounts content every `ms` while visible, so the sequence replays. */
const useLoop = (ms) => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const seen = useInView(ref, { amount: 0.3, once: true });
  const reduce = useReducedMotion();
  const [k, setK] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setInterval(() => setK((x) => x + 1), ms);
    return () => clearInterval(t);
  }, [inView, reduce, ms]);

  return [ref, k, seen];
};

const Pop = ({ d = 0, className = "", children }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 8, scale: 0.96 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ delay: d, duration: 0.45, ease }}
  >
    {children}
  </motion.div>
);

const Dots = ({ className = "" }) => (
  <span className={`typing-indicator inline-flex gap-1 ${className}`}>
    <span className="size-[0.5em] rounded-full bg-current" />
    <span className="size-[0.5em] rounded-full bg-current" />
    <span className="size-[0.5em] rounded-full bg-current" />
  </span>
);

/** A typing bubble from `from` to `to`, then `children` in the same spot. */
const TypingThen = ({ from, to, className, children }) => (
  <div className="grid">
    <motion.div
      className={`[grid-area:1/1] self-start ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ delay: from, duration: to - from, times: [0, 0.1, 0.85, 1] }}
    >
      <Dots className="text-ink-soft" />
    </motion.div>
    <Pop d={to} className={`[grid-area:1/1] ${className}`}>
      {children}
    </Pop>
  </div>
);

const Words = ({ text, d = 0, step = 0.045 }) =>
  text.split(" ").map((w, i) => (
    <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: d + i * step, duration: 0.2 }}>
      {w}{" "}
    </motion.span>
  ));

const DocIcon = () => (
  <svg viewBox="0 0 16 16" className="size-[1.1em] shrink-0" aria-hidden>
    <path d="M4 1.5h5l3 3v10H4z" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <path d="M9 1.5v3h3" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

/* ---------------------------------------------------------------- RAG assistant (phone chat) */
export const RagMock = () => {
  const [ref, k, seen] = useLoop(8500);
  return (
    <div ref={ref} className="relative h-full w-full">
      <IllustrationTag dark />
      <Fit>
        <PhoneFrame>
          <div className="flex h-full flex-col bg-[#EFE9DD] leading-snug text-ink" style={{ fontSize: "clamp(7px, 2.3cqh, 12px)" }}>
            <div className="flex items-center gap-2 bg-ink px-3 pb-2 pt-[2.6em] text-paper">
              <span className="grid size-[2.4em] place-items-center rounded-full bg-accent font-bold text-ink">AI</span>
              <div>
                <p className="font-semibold">Knowledge Assistant</p>
                <p className="text-[0.8em] text-paper/60">on-premise · online</p>
              </div>
            </div>
            <div key={k} className="flex flex-1 flex-col gap-[0.7em] p-[0.9em]">
              {seen && (
                <>
                  <Pop d={0.3} className="max-w-[82%] self-end rounded-xl rounded-tr-sm bg-[#F8D6C8] px-[0.9em] py-[0.6em]">
                    How do I request VPN access for a new joiner?
                  </Pop>
                  <TypingThen from={1} to={2.6} className="max-w-[88%] self-start rounded-xl rounded-tl-sm bg-white px-[0.9em] py-[0.6em] shadow-sm">
                    Raise an IT ticket under <b>Access → VPN</b> with the joiner's employee ID. Approval usually takes a day.
                    <span className="mt-[0.6em] flex items-center gap-1 rounded-md bg-paper-2 px-[0.6em] py-[0.4em] font-mono text-[0.85em] text-ink-soft">
                      <DocIcon /> IT-Handbook.pdf · p.12
                    </span>
                  </TypingThen>
                  <Pop d={4} className="self-end rounded-xl rounded-tr-sm bg-[#F8D6C8] px-[0.9em] py-[0.6em]">
                    Perfect, thanks!
                  </Pop>
                </>
              )}
            </div>
            <div className="m-[0.8em] rounded-full bg-white px-[1em] py-[0.6em] text-ink-soft">Message</div>
          </div>
        </PhoneFrame>
      </Fit>
    </div>
  );
};

/* ---------------------------------------------------------------- support reply drafted for approval */
export const ApprovalMock = () => {
  const [ref, k, seen] = useLoop(8500);
  const draft =
    "Hi, thanks for reaching out. Your order shipped yesterday and is with the courier now. You should have it within two working days.";
  return (
    <div ref={ref} className="relative h-full w-full">
      <IllustrationTag dark />
      <Fit className="p-[4%]">
        <BrowserFrame url="helpdesk · ticket queue">
          <div key={k} className="flex h-full flex-col gap-[0.8em] p-[1.2em] text-ink" style={{ fontSize: "clamp(7px, 1.9cqw, 13px)" }}>
            {seen && (
              <>
                <Pop className="flex items-start gap-[0.7em]">
                  <span className="grid size-[2.2em] shrink-0 place-items-center rounded-full bg-paper-2 font-semibold">C</span>
                  <p className="rounded-lg bg-paper px-[0.9em] py-[0.6em]">My order hasn't arrived yet. Can you check the status?</p>
                </Pop>
                <Pop d={0.6} className="flex-1 rounded-lg border border-dashed border-accent bg-[#FDF3EE] p-[0.9em]">
                  <p className="mb-[0.4em] flex items-center gap-[0.5em] font-mono text-[0.8em] uppercase tracking-wider text-[#B3330F]">
                    <span className="size-[0.6em] rounded-full bg-accent" /> Drafted by agent · needs approval
                  </p>
                  <p className="leading-relaxed">
                    <Words text={draft} d={1} />
                  </p>
                </Pop>
                <Pop d={1.2} className="flex items-center justify-end gap-[0.6em]">
                  <span className="rounded-full border border-ink px-[1em] py-[0.45em] font-semibold">Edit</span>
                  <span className="relative grid overflow-hidden rounded-full font-semibold">
                    <motion.span
                      className="[grid-area:1/1] bg-ink px-[1em] py-[0.45em] text-paper"
                      animate={{ opacity: [1, 1, 0] }}
                      transition={{ delay: 4.6, duration: 0.3 }}
                    >
                      Approve &amp; send
                    </motion.span>
                    <motion.span
                      className="[grid-area:1/1] bg-accent px-[1em] py-[0.45em] text-center text-ink"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 4.75, duration: 0.3 }}
                    >
                      Sent ✓
                    </motion.span>
                  </span>
                </Pop>
              </>
            )}
          </div>
        </BrowserFrame>
      </Fit>
    </div>
  );
};

/* ---------------------------------------------------------------- OCR pipeline */
const routes = ["Text extraction", "Email analysis", "Translation"];
const fields = [
  ["Document", "Invoice"],
  ["Language", "Arabic"],
  ["Pages", "2"],
];

export const OcrMock = () => {
  const [ref, k, seen] = useLoop(7000);
  return (
    <div ref={ref} className="relative h-full w-full" style={{ containerType: "size" }}>
      <IllustrationTag />
      <div
        key={k}
        className="grid h-full w-full grid-cols-[0.8fr_1fr] items-center gap-[5%] px-[6%] py-[9%] text-ink"
        style={{ fontSize: "clamp(7px, min(2.6cqh, 1.7cqw), 14px)" }}
      >
        {/* scanned page: as tall as fits, never wider than its column */}
        <div
          className="relative mx-auto aspect-[3/4] overflow-hidden rounded-md bg-white p-[9%] shadow-[0_30px_60px_-25px_rgba(18,18,18,0.6)]"
          style={{ width: "min(100%, 62cqh)" }}
        >
          <div className="mb-[10%] h-[5%] w-1/2 rounded bg-ink/80" />
          {[92, 80, 86, 60, 0, 90, 74, 84, 50, 0, 70, 40].map((w, i) => (
            <div key={i} className="mb-[5%] h-[2.4%] rounded bg-ink/15" style={{ width: `${w}%` }} />
          ))}
          <div className="absolute bottom-[8%] right-[9%] size-[18%] rounded-full border-2 border-accent/70" />
          {seen && (
            <motion.div
              className="absolute inset-x-0 h-[3px] bg-accent shadow-[0_0_18px_4px_rgba(226,71,27,0.55)]"
              initial={{ top: "0%" }}
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 3, ease: "easeInOut", repeat: Infinity }}
            />
          )}
        </div>

        {/* pipeline */}
        {seen && (
          <div className="flex flex-col gap-[0.9em]">
            <Pop className="flex flex-wrap items-center gap-[0.4em] font-mono text-[0.85em]">
              {["PaddleOCR", "Qwen2.5-VL", "FastAPI"].map((n, i) => (
                <span key={n} className="flex items-center gap-[0.4em]">
                  <span className="rounded bg-ink px-[0.6em] py-[0.3em] text-paper">{n}</span>
                  {i < 2 && <span aria-hidden>→</span>}
                </span>
              ))}
            </Pop>
            <dl className="rounded-lg bg-paper/90 p-[0.9em]">
              {fields.map(([label, value], i) => (
                <Pop key={label} d={0.8 + i * 0.45} className="flex justify-between border-b border-ink/10 py-[0.35em] last:border-0">
                  <dt className="text-ink-soft">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </Pop>
              ))}
            </dl>
            <div className="flex flex-col gap-[0.4em]">
              {routes.map((r, i) => (
                <motion.span
                  key={r}
                  className="rounded-full border border-ink px-[0.9em] py-[0.35em] font-semibold"
                  initial={{ backgroundColor: "rgba(18,18,18,0)", color: "#121212" }}
                  animate={{
                    backgroundColor: ["rgba(18,18,18,0)", "rgba(18,18,18,1)", "rgba(18,18,18,1)"],
                    color: ["#121212", "#F3EFE6", "#F3EFE6"],
                  }}
                  transition={{ delay: 2.6 + i * 0.7, duration: 0.5 }}
                >
                  → {r}
                </motion.span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- group call */
const people = [
  ["AK", "bg-ink text-paper"],
  ["MS", "bg-accent text-ink"],
  ["RN", "bg-paper-2 text-ink"],
  ["LH", "bg-[#3A3833] text-paper"],
  ["SY", "bg-[#D9CFBD] text-ink"],
  ["JB", "bg-[#7A3A26] text-paper"],
];

export const CallMock = () => {
  const [ref, , seen] = useLoop(60000);
  return (
    <div ref={ref} className="relative h-full w-full">
      <IllustrationTag />
      <Fit>
        <PhoneFrame>
          <div className="flex h-full flex-col bg-ink text-paper" style={{ fontSize: "clamp(7px, 2.2cqh, 12px)" }}>
            <div className="flex items-center justify-between px-[1em] pb-[0.6em] pt-[2.6em]">
              <span className="font-semibold">Team sync · 6</span>
              <span className="font-mono text-paper/60">12:48</span>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-[0.4em] px-[0.5em]">
              {people.map(([initials, cls], i) => (
                <div key={initials} className={`relative grid place-items-center rounded-lg ${cls}`}>
                  <span className="text-[1.6em] font-bold">{initials}</span>
                  {seen && (
                    <motion.span
                      className="absolute inset-0 rounded-lg border-[3px] border-[#6CB46A]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 2.2, delay: i * 1.3, repeat: Infinity, repeatDelay: people.length * 1.3 - 2.2 }}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-[0.8em] py-[1.1em]">
              <span className="grid size-[2.8em] place-items-center rounded-full bg-paper/15">
                <svg viewBox="0 0 24 24" className="size-[1.3em]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <rect x="9" y="3" width="6" height="11" rx="3" />
                  <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
                </svg>
              </span>
              <span className="grid size-[2.8em] place-items-center rounded-full bg-paper/15">
                <svg viewBox="0 0 24 24" className="size-[1.3em]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <rect x="3" y="6" width="13" height="12" rx="2" />
                  <path d="m16 10 5-3v10l-5-3" />
                </svg>
              </span>
              <span className="grid size-[2.8em] place-items-center rounded-full bg-accent text-ink">
                <svg viewBox="0 0 24 24" className="size-[1.3em]" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </span>
            </div>
          </div>
        </PhoneFrame>
      </Fit>
    </div>
  );
};
