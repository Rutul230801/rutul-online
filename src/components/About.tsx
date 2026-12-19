import { about, definition, facts, lastUpdated } from "@/data/content";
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
          {/* Answer-first summary: the sentence search engines and AI assistants can quote as-is. */}
          <p className="border-l-2 border-warm pl-5 text-[19px] leading-relaxed text-ink sm:text-xl">{definition}</p>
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

      <div className="wrap pb-24 md:pb-28">
        <Reveal>
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-[22px] font-semibold tracking-tight">At a glance</h3>
            <p className="font-mono text-[12px] text-dim">
              Updated <time dateTime={lastUpdated.iso}>{lastUpdated.label}</time>
            </p>
          </div>
          <dl className="overflow-hidden rounded-[14px] border border-line">
            {facts.map((f, i) => (
              <div
                key={f.k}
                className={`grid gap-1 px-5 py-4 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6 ${
                  i % 2 ? "bg-bg2" : "bg-card/60"
                }`}
              >
                <dt className="text-sm text-mute">{f.k}</dt>
                <dd className="text-[15px] text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
