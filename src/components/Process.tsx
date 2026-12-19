import { process } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Six-step delivery process drawn as a numbered rail: horizontal on desktop, vertical on phones. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-t border-line">
      <div className="wrap flex flex-col gap-10 py-20 md:py-24">
        <SectionHeading
          id="process-title"
          index="05"
          label="How I build AI solutions"
          title="Six steps, the same on every project."
          aside="Evaluation sits before deployment on purpose: nothing ships until it is measured."
        />
        <ol className="grid gap-0 sm:grid-cols-2 lg:grid-cols-6">
          {process.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.03} className="relative flex gap-4 border-l border-line2 pb-8 pl-5 lg:flex-col lg:gap-3 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-5 lg:pt-5">
              <span aria-hidden className={`absolute -left-[5px] top-0 h-[9px] w-[9px] rounded-full lg:-top-[5px] lg:left-0 ${s.title === "Evaluation" ? "bg-accent" : "bg-line2"}`} />
              <span className="font-mono text-[13px] text-dim">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-semibold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-[15px] text-mute">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
