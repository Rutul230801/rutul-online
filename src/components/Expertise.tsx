import { expertise } from "@/data/content";
import { Reveal } from "./Reveal";

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="border-t border-line">
      <div className="wrap grid gap-10 py-20 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <Reveal className="self-start lg:sticky lg:top-28">
          <p className="eyebrow mb-3">03 — Expertise</p>
          <h2 id="expertise-title" className="h2 max-w-[16ch]">
            What I use, and where I&apos;ve used it.
          </h2>
          <p className="mt-4 max-w-[38ch] text-mute">Only tools I have shipped with. No percentages — the case studies show the depth.</p>
        </Reveal>
        <dl className="border-b border-line">
          {expertise.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.04} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-6">
              <dt className="font-semibold text-ink">{g.title}</dt>
              <dd>
                <p className="text-body">{g.text}</p>
                <p className="mt-2 font-mono text-[13px] leading-relaxed text-dim">{g.items.join(" · ")}</p>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
