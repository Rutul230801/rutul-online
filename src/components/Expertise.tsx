import { alsoUsed, expertise } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Expertise() {
  return (
    <section id="expertise" className="border-t border-line">
      <div className="wrap py-24 md:py-28">
        <SectionHeading
          index="02"
          label="Expertise"
          title="The stack I work in."
          aside="Tools are chosen per problem. These are the ones I reach for and have shipped with."
          className="mb-14"
        />

        {/* 1px gaps over a line-coloured background draw clean dividers at every breakpoint */}
        <div className="grid gap-px border-y border-line2 bg-line sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.06} className="bg-bg py-7 sm:px-6">
              <h3 className="mb-5 text-[15px] font-medium text-accent">{group.title}</h3>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="text-[19px] leading-snug text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="stack mt-8 leading-loose">Also: {alsoUsed.join(" · ")}</p>
        </Reveal>
      </div>
    </section>
  );
}
