/* Device frames. Each sizes itself to the nearest size container (container-type: size). */

export const Fit = ({ children, className = "" }) => (
  <div className={`flex h-full w-full items-center justify-center ${className}`} style={{ containerType: "size" }}>
    {children}
  </div>
);

export const BrowserFrame = ({ url, children }) => (
  <div
    className="flex flex-col overflow-hidden rounded-xl border border-ink/15 bg-white shadow-[0_40px_80px_-30px_rgba(18,18,18,0.5)]"
    style={{ width: "min(100cqw, calc((100cqh - 2rem) * 1.6))" }}
  >
    <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-ink/10 bg-paper px-3">
      <span className="size-2.5 rounded-full bg-[#E5604A]" />
      <span className="size-2.5 rounded-full bg-[#E8B84A]" />
      <span className="size-2.5 rounded-full bg-[#6CB46A]" />
      {url && (
        <span className="mx-auto max-w-[60%] truncate rounded-full bg-paper-2 px-3 py-0.5 font-mono text-[10px] text-ink-soft">
          {url}
        </span>
      )}
    </div>
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper">{children}</div>
  </div>
);

export const PhoneFrame = ({ children }) => (
  <div
    className="relative shrink-0 overflow-hidden rounded-[2rem] border-[6px] border-ink bg-ink shadow-[0_40px_80px_-30px_rgba(18,18,18,0.55)]"
    style={{ height: "min(100cqh, calc(100cqw * 2.1))", aspectRatio: "9 / 19" }}
  >
    <span className="absolute left-1/2 top-1.5 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-ink" />
    <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-paper">{children}</div>
  </div>
);

export const IllustrationTag = ({ dark }) => (
  <span
    className={`absolute left-3 top-3 z-20 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
      dark ? "bg-paper/15 text-paper" : "bg-ink/10 text-ink"
    }`}
  >
    Illustration
  </span>
);
