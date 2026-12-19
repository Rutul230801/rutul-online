import { education, experience } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="border-t border-line bg-bg2">
      <div className="wrap py-24 md:py-28">
        <SectionHeading index="04" label="Experience" title="Where I've built." className="mb-14" />

        <ol>
          {experience.map((job, i) => (
            <Reveal
              as="li"
              key={job.period}
              delay={i * 0.05}
              className={`grid gap-4 border-t py-9 md:grid-cols-[220px_minmax(0,1fr)_minmax(0,1fr)] md:gap-8 ${
                i === 0 ? "border-line2" : "border-line"
              } ${i === experience.length - 1 ? "border-b border-b-line" : ""}`}
            >
              <p className="font-mono text-[13px] text-mute">{job.period}</p>
              <div>
                <h3 className="text-[22px] font-semibold">{job.role}</h3>
                <p className="mt-1 text-mute">{job.org}</p>
                {job.note && <p className="mt-3.5 text-[13px] text-accent">{job.note}</p>}
              </div>
              <ul className="grid list-disc gap-2 pl-5 text-[15px] text-soft marker:text-dim">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        <Reveal className="grid gap-3 pt-8 md:grid-cols-[220px_minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
          <p className="font-mono text-[13px] text-mute">Education</p>
          {education.map((e) => (
            <p key={e} className="text-[15px] text-soft">
              {e}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
