import { ArrowRight } from "lucide-react";
import { hero, site } from "@/data/content";
import { HeroDiagram } from "./HeroDiagram";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="home" className="wrap grid items-center gap-14 pb-20 pt-16 md:pb-24 md:pt-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <Reveal className="flex flex-col gap-7">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-warm/40 bg-warm/10 text-sm font-semibold text-warm"
          >
            RP
          </span>
          <p className="text-[15px] leading-snug text-soft">
            Hi, I&apos;m <span className="font-medium text-ink">{site.name}</span>
            <span className="block font-mono text-[12px] tracking-[0.08em] text-accent">{hero.eyebrow}</span>
          </p>
        </div>
        <h1 className="max-w-[13ch] text-[42px] font-semibold leading-[1.02] tracking-tightest sm:text-[56px] lg:text-[64px]">
          {hero.title}
        </h1>
        <p className="max-w-[52ch] text-lg leading-relaxed text-mute sm:text-[19px]">{hero.lead}</p>

        <div className="flex flex-wrap gap-3">
          <a
            href="#projects"
            className="group inline-flex min-h-[48px] items-center gap-2 rounded-md bg-accent px-5 text-[15px] font-semibold text-bg transition-transform hover:-translate-y-px"
          >
            Explore My Work
            <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-[48px] items-center rounded-md border border-white/[0.16] px-5 text-[15px] transition-colors hover:border-white/30 hover:bg-white/[0.03]"
          >
            Let&apos;s Talk
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-5 text-sm text-mute">
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {hero.availability}
          </span>
          <span>{hero.location}</span>
          <span className="flex gap-4">
            {site.github && (
              <a className="link-u" href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            )}
            <a className="link-u" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className="link-u" href={`mailto:${site.email}`}>
              Email
            </a>
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <HeroDiagram />
      </Reveal>
    </section>
  );
}
