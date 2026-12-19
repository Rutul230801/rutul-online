import Image from "next/image";
import { about, definition, education, facts, site } from "@/data/content";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line">
      <div className="wrap grid gap-12 py-20 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <Reveal className="flex flex-col gap-6">
          <p className="eyebrow">01 — About</p>
          {site.portrait ? (
            <Image
              src={site.portrait}
              alt={`Portrait of ${site.name}`}
              width={480}
              height={600}
              className="aspect-[4/5] w-full max-w-[360px] rounded-card object-cover"
            />
          ) : (
            /* No photo yet: show verifiable facts instead of a stock or generated face. */
            <dl className="card divide-y divide-line">
              {facts.map((f) => (
                <div key={f.k} className="flex flex-col gap-0.5 px-5 py-3.5">
                  <dt className="font-mono text-[12px] uppercase tracking-[0.04em] text-dim">{f.k}</dt>
                  <dd className="text-[15px] text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col gap-5">
          <h2 id="about-title" className="h2 max-w-[22ch]">
            {about.title}
          </h2>
          {/* Answer-first definition: quotable by search engines and AI assistants. */}
          <p className="text-lg font-medium text-ink">{definition}</p>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="max-w-prose text-[17px] leading-relaxed text-body">
              {p}
            </p>
          ))}
          <p className="max-w-prose text-[17px] leading-relaxed text-body">{about.beyond}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-mute">
            {education.map((e) => (
              <span key={e}>{e}</span>
            ))}
          </div>
          <a href={site.resume} download className="link-u self-start py-1.5 text-[15px]">
            Download the full résumé (PDF)
          </a>
        </Reveal>
      </div>
    </section>
  );
}
