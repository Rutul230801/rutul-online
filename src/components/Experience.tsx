import { Award } from "lucide-react";
import { experience } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line bg-bg2">
      <div className="wrap flex flex-col gap-10 py-20 md:py-24">
        <SectionHeading id="experience-title" index="04" label="Experience" title="From Python developer to AI engineer." />
        <ol className="relative flex flex-col gap-10 border-l border-line2 pl-6 sm:pl-10">
          {experience.map((job) => (
            <Reveal as="li" key={job.period} className="relative grid gap-3 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
              <span aria-hidden className="absolute -left-[29px] top-[7px] h-[9px] w-[9px] rounded-full border-2 border-accent bg-bg2 sm:-left-[45px]" />
              <div>
                <p className="font-mono text-[13px] text-mute">{job.period}</p>
                {job.note && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[13px] text-accent">
                    <Award size={14} aria-hidden />
                    {job.note}
                  </p>
                )}
              </div>
              <div className="card p-6">
                <h3 className="text-xl font-semibold tracking-tight text-ink">{job.role}</h3>
                <p className="text-mute">{job.org}</p>
                <ul className="mt-4 flex flex-col gap-2 text-[15px] text-body">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-dim" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-[12px] text-dim">{job.stack}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
