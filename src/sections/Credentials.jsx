import SectionHead from "../components/SectionHead";
import { documents, education } from "../constants";

const RowLink = ({ children, ...props }) => (
  <a {...props} className="link-draw inline-flex min-h-11 items-center whitespace-nowrap font-semibold">
    {children}
  </a>
);

const Credentials = () => (
  <section id="credentials" className="gutter scroll-mt-20 pt-24 md:pt-40">
    <SectionHead
      index="05"
      label="Credentials"
      aside="Education · certificates · awards"
      title={[
        <>
          Paper <span className="serif-accent">trail</span>
        </>,
      ]}
    />

    <div className="mb-14 grid grid-cols-12 gap-4 bg-paper-2 p-6 md:p-10">
      <p className="label col-span-12 text-ink md:col-span-3">Education · {education.years}</p>
      <div className="col-span-12 md:col-span-9">
        <p className="display text-[clamp(1.8rem,3.4vw,3rem)]">{education.school}</p>
        <p className="mt-2 text-lg text-ink-soft">{education.degree}</p>
      </div>
    </div>

    <ul>
      {documents.map((doc, i) => (
        <li
          key={doc.file}
          className="grid grid-cols-12 items-center gap-x-4 gap-y-1 border-t border-ink py-5 transition-colors last:border-b hover:bg-paper-2"
        >
          <span className="label col-span-2 text-ink md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
          <div className="col-span-10 md:col-span-6">
            <p className="font-display text-xl font-bold tracking-tight md:text-3xl">{doc.title}</p>
            <p className="text-ink-soft md:hidden">{doc.issuer}</p>
          </div>
          <p className="hidden text-lg text-ink-soft md:col-span-2 md:block">{doc.issuer}</p>
          <div className="col-span-12 flex flex-wrap gap-x-5 md:col-span-3 md:justify-end">
            <RowLink href={doc.file} target="_blank" rel="noopener noreferrer" aria-label={`View ${doc.title}, ${doc.issuer}`}>
              View ↗
            </RowLink>
            <RowLink href={doc.file} download aria-label={`Download ${doc.title}, ${doc.issuer}`}>
              Download ↓
            </RowLink>
            {doc.verify && (
              <RowLink href={doc.verify} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${doc.title} on Credly`}>
                Verify ↗
              </RowLink>
            )}
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default Credentials;
