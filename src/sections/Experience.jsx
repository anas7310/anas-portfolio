import { useState } from "react";
import { motion } from "motion/react";
import SectionHead from "../components/SectionHead";
import { experience } from "../constants";

const PREVIEW = 3;

const Role = ({ job }) => {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? job.highlights : job.highlights.slice(0, PREVIEW);
  const hidden = job.highlights.length - PREVIEW;
  const listId = `role-${job.company.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <article className="relative grid grid-cols-12 gap-x-4 gap-y-6 py-10 md:py-14">
      {/* rule draws itself in from the left */}
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left bg-ink"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="col-span-12 flex items-center gap-4 md:col-span-3 md:flex-col md:items-start">
        <motion.img
          initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
          whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          src={job.logo}
          alt=""
          width={56}
          height={56}
          loading="lazy"
          decoding="async"
          className="size-12 rounded-full border border-line bg-paper-2 object-contain p-1.5 md:size-14"
        />
        <div>
          <p className="label text-ink">{job.period}</p>
          <p className="mt-1 text-lg font-semibold">{job.company}</p>
          <p className="text-ink-soft">{job.place}</p>
        </div>
      </div>

      <div className="col-span-12 md:col-span-6">
        <h3 className="display text-[clamp(1.9rem,3.6vw,3.5rem)]">{job.role}</h3>
        {job.award && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-ink">
            <span aria-hidden>★</span> {job.award}
          </p>
        )}
        <ul id={listId} className="mt-6 space-y-3">
          {shown.map((h) => (
            <li key={h} className="flex gap-3 text-lg leading-relaxed text-ink-soft">
              <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-ink" />
              {h}
            </li>
          ))}
        </ul>
        {hidden > 0 && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((v) => !v)}
            className="link-draw mt-5 min-h-11 font-semibold"
          >
            {expanded ? "Show less" : `Show ${hidden} more`}
          </button>
        )}
      </div>

      <ul className="col-span-12 flex flex-wrap content-start gap-2 md:col-span-3 md:justify-end" aria-label="Tech used">
        {job.tech.map((t) => (
          <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs">
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
};

const Experience = () => (
  <section id="experience" className="gutter scroll-mt-20 pt-24 md:pt-40">
    <SectionHead
      index="03"
      label="Experience"
      aside="Qatar · India · since 2022"
      title={[
        <>
          Where I've <span className="serif-accent">worked</span>
        </>,
      ]}
    />
    {experience.map((job) => (
      <Role key={job.company} job={job} />
    ))}
    <div aria-hidden className="h-px bg-ink" />
  </section>
);

export default Experience;
