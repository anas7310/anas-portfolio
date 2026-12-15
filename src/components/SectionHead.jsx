import MaskText from "./MaskText";

/** Editorial section header: "(02) Label" on a rule, then a large title. */
const SectionHead = ({ index, label, title, aside, dark = false }) => (
  <header className="mb-12 md:mb-20">
    <div
      className={`flex items-baseline justify-between border-t pt-4 ${dark ? "border-paper/25" : "border-line"}`}
    >
      <p className={`label ${dark ? "text-paper/70" : ""}`}>
        ({index}) {label}
      </p>
      {aside && <p className={`label hidden md:block ${dark ? "text-paper/70" : ""}`}>{aside}</p>}
    </div>
    <MaskText
      as="h2"
      lines={title}
      className="display mt-6 text-[clamp(2.6rem,7vw,7rem)]"
    />
  </header>
);

export default SectionHead;
