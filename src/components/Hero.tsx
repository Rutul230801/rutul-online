import { ArrowRight, Download } from "lucide-react";
import { hero, impact, site } from "@/data/content";
import { SocialLinks } from "./SocialLinks";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-x-clip border-b border-transparent"
    >
      <div
        aria-hidden
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
      />
      <div className="wrap grid gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16 lg:pb-24 lg:pt-24">
        <div className="flex flex-col gap-7">
          <p className="eyebrow flex items-center gap-2">
            <span aria-hidden className="h-[7px] w-[7px] rounded-full bg-live" />
            {hero.status} · {site.city}, India
          </p>
          <h1 id="hero-title" className="max-w-[16ch] text-[40px] font-semibold leading-[1.05] tracking-tightest text-ink sm:text-[52px] lg:text-[58px]">
            {hero.title}
          </h1>
          <p className="max-w-[42ch] text-lg text-body sm:text-xl">{hero.lead}</p>
          <p className="max-w-[58ch] text-mute">{hero.body}</p>

          <ul aria-label="Highlights" className="flex flex-wrap gap-2">
            {hero.highlights.map((h) => (
              <li key={h} className="chip">
                {h}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              Explore my work
              <ArrowRight size={16} aria-hidden />
            </a>
            <a href={site.resume} download className="btn-secondary">
              <Download size={16} aria-hidden />
              Download résumé
            </a>
            <a href="#contact" className="btn px-2 text-accent hover:text-ink">
              Let&apos;s connect →
            </a>
          </div>

          <SocialLinks />
        </div>

        <aside aria-labelledby="impact-title" className="card self-start p-6 shadow-[0_1px_2px_rgba(22,24,29,0.04)] sm:p-7">
          <h2 id="impact-title" className="font-mono text-[12px] uppercase tracking-[0.04em] text-dim">
            Impact · measured in production
          </h2>
          <dl className="mt-4">
            {impact.map((m) => (
              <div key={m.label} className="grid grid-cols-[104px_minmax(0,1fr)] gap-4 border-t border-line py-4 last:pb-0 sm:grid-cols-[120px_minmax(0,1fr)]">
                <dd className="col-start-1 row-start-1 text-[28px] font-semibold leading-none tracking-tight text-ink sm:text-[30px]">
                  {m.value}
                </dd>
                <dt className="col-start-2 row-start-1 text-sm text-body">
                  {m.label}
                  <span className="mt-1 block font-mono text-[12px] text-dim">{m.context}</span>
                </dt>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
