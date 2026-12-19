import { about } from "@/data/content";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="border-t border-line bg-bg2">
      <div className="wrap grid gap-12 py-24 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
        <Reveal>
          <p className="eyebrow mb-4">01 — About</p>
          <h2 className="h2">{about.title}</h2>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-5 text-[17px] leading-[1.75] text-soft sm:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <dl className="mt-3 grid gap-6 border-t border-line pt-6 sm:grid-cols-3 sm:gap-0">
            {about.highlights.map((h) => (
              <div key={h.label} className="sm:pr-5">
                <dt className="sr-only">{h.label}</dt>
                <dd className="text-[30px] font-semibold tracking-tight text-ink">{h.value}</dd>
                <dd className="text-sm leading-snug text-mute">{h.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
