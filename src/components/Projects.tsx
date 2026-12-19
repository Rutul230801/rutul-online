import { ArrowRight } from "lucide-react";
import { documents, featured, football, moreWork, pair, voice } from "@/data/content";
import { LinkOrNote } from "./LinkOrNote";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function Tag({ children }: { children: string }) {
  return <p className="font-mono text-[12px] text-mute">{children}</p>;
}

function Stack({ items }: { items: string[] }) {
  return (
    <p className="stack">
      <span className="sr-only">Technologies: </span>
      {items.join(" · ")}
    </p>
  );
}

/** A — large case study with problem / approach / challenges / results and an architecture flow. */
function Featured() {
  return (
    <Reveal as="article" className="wrap pb-20 pt-10">
      <div className="rounded-[14px] border border-line bg-card p-6 sm:p-10 lg:p-12">
        <div className="mb-7 flex flex-wrap justify-between gap-3 font-mono text-[12px] text-mute">
          <span>{featured.tag}</span>
          <span>{featured.client}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col gap-5">
            <h3 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[36px]">{featured.title}</h3>
            <p className="text-[17px] text-soft">{featured.summary}</p>
            <Stack items={featured.stack} />
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {featured.links.map((l) => (
                <LinkOrNote key={l.label} {...l} />
              ))}
            </div>
          </div>

          <dl className="grid gap-5 text-[15px]">
            {featured.details.map((d) => (
              <div key={d.k}>
                <dt className="mb-1 text-[13px] text-accent">{d.k}</dt>
                <dd className="text-soft">{d.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-11 border-t border-line pt-7">
          <p className="mb-4 text-[13px] text-mute">Architecture</p>
          <ol className="flex flex-wrap items-center gap-2.5 font-mono text-[13px]">
            {featured.architecture.map((step, i) => (
              <li key={step} className="flex items-center gap-2.5">
                <span
                  className={`rounded-md border px-3 py-2 ${
                    i === featured.highlightStep ? "border-accent text-accent" : "border-white/[0.12]"
                  }`}
                >
                  {step}
                </span>
                {i < featured.architecture.length - 1 && (
                  <span aria-hidden className="text-dim">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  );
}

/** B — one big production metric beside the story. */
function Voice() {
  return (
    <article className="border-y border-line bg-bg2">
      <div className="wrap grid items-start gap-12 py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <Reveal>
          <Tag>{voice.tag}</Tag>
          <p className="mt-5 text-[96px] font-semibold leading-[0.9] tracking-[-0.05em] text-accent sm:text-[120px]">{voice.metric}</p>
          <p className="mt-4 max-w-[30ch] text-[15px] text-mute">{voice.metricLabel}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-5">
          <h3 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[32px]">{voice.title}</h3>
          <p className="text-[17px] text-soft">{voice.summary}</p>
          <ul className="grid list-disc gap-2 pl-5 text-[15px] text-soft marker:text-dim">
            {voice.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <Stack items={voice.stack} />
          <p className="text-sm text-dim">Code: proprietary to the employer</p>
        </Reveal>
      </div>
    </article>
  );
}

/** C + D — editorial pair under heavy top rules. */
function Pair() {
  return (
    <div className="wrap grid gap-12 py-20 md:grid-cols-2">
      {pair.map((p, i) => (
        <Reveal as="article" key={p.title} delay={i * 0.08} className="flex flex-col gap-4 border-t-2 border-ink pt-6">
          <Tag>{p.tag}</Tag>
          <h3 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.02em]">{p.title}</h3>
          <p className="text-soft">{p.summary}</p>
          <p className="text-[15px] text-mute">
            <span className="text-ink">Approach:</span> {p.approach} <span className="text-ink">Scale:</span> {p.challenge}
          </p>
          <dl className="flex flex-wrap gap-x-10 gap-y-4 py-2">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="text-[34px] font-semibold tracking-tight">{m.value}</dd>
                <dd className="text-[13px] text-mute">{m.label}</dd>
              </div>
            ))}
          </dl>
          <Stack items={p.stack} />
        </Reveal>
      ))}
    </div>
  );
}

/** E — split card with a checklist panel. */
function Documents() {
  return (
    <Reveal as="article" className="wrap pb-20">
      <div className="grid overflow-hidden rounded-[14px] border border-line md:grid-cols-2">
        <div className="flex flex-col gap-4 p-6 sm:p-10">
          <Tag>{documents.tag}</Tag>
          <h3 className="text-[28px] font-semibold leading-[1.15] tracking-[-0.02em]">{documents.title}</h3>
          <p className="text-soft">{documents.summary}</p>
          <p className="text-[15px] text-mute">
            <span className="text-ink">Challenge:</span> {documents.challenge}
          </p>
          <Stack items={documents.stack} />
        </div>
        <div className="border-t border-line bg-bg2 p-6 sm:p-10 md:border-l md:border-t-0">
          <p className="mb-3.5 text-sm text-mute">Checks run on every PDF</p>
          <ul className="font-mono text-[13px]">
            {documents.checks.map((c) => (
              <li key={c} className="flex justify-between gap-4 border-t border-line py-3">
                <span>{c}</span>
                <span className="text-accent">pass / flag</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

/** F — narrative beside a numbered pipeline. */
function Football() {
  return (
    <article className="wrap grid items-start gap-12 pb-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
      <Reveal className="flex flex-col gap-4">
        <Tag>{football.tag}</Tag>
        <h3 className="text-[28px] font-semibold leading-[1.15] tracking-[-0.02em]">{football.title}</h3>
        <p className="text-soft">{football.summary}</p>
        <p className="text-[15px] text-mute">
          <span className="text-ink">Challenge:</span> {football.challenge}
        </p>
        <Stack items={football.stack} />
      </Reveal>
      <Reveal delay={0.1}>
        <ol className="text-[15px]" aria-label="Processing pipeline">
          {football.steps.map((s, i) => (
            <li key={s} className="flex gap-4 border-t border-line py-3.5 last:border-b">
              <span aria-hidden className="w-5 font-mono text-[13px] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              {s}
            </li>
          ))}
        </ol>
      </Reveal>
    </article>
  );
}

function MoreWork() {
  return (
    <Reveal className="wrap pb-24 md:pb-28">
      <p className="mb-2 text-[13px] text-mute">More work — ask me about these</p>
      <ul>
        {moreWork.map((w) => (
          <li key={w.title}>
            <a
              href="#contact"
              className="group grid gap-1.5 border-t border-line px-3 py-5 transition-colors last-of-type:border-b hover:bg-bg2 md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)_auto] md:items-center md:gap-6"
            >
              <span className="font-medium">{w.title}</span>
              <span className="text-[15px] text-mute">{w.text}</span>
              <span className="flex items-center gap-2 font-mono text-[13px] text-dim">
                {w.tag}
                <ArrowRight size={14} aria-hidden className="opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="border-t border-line">
      <div className="wrap pb-6 pt-24 md:pt-28">
        <SectionHeading index="03" label="Selected work" title="Case studies from production systems." />
      </div>
      <Featured />
      <Voice />
      <Pair />
      <Documents />
      <Football />
      <MoreWork />
    </section>
  );
}
