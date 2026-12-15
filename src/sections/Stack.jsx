import SectionHead from "../components/SectionHead";
import { stack } from "../constants";

const Stack = () => (
  <section id="stack" className="gutter scroll-mt-20 pt-24 md:pt-40">
    <SectionHead
      index="04"
      label="Stack"
      title={[
        <>
          Tools of the <span className="serif-accent">trade</span>
        </>,
      ]}
    />
    <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
      {stack.map(({ group, items }) => (
        <div key={group} className="border-t border-ink pb-10 pt-5">
          <h3 className="label text-ink">{group}</h3>
          <ul className="mt-5 space-y-2">
            {items.map((item) => (
              <li key={item} className="font-display text-2xl font-semibold tracking-tight">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Stack;
