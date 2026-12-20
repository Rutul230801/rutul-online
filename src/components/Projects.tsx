"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { moreWork, projects, type Project } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const caseHref = (p: Project) => `/projects/${p.slug}/`;

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const countWord = (n: number) => NUMBER_WORDS[n] ?? String(n);

function projectGroup(p: Project): string {
  if (/rag|agent|voice/i.test(p.category)) return "GenAI & Agents";
  if (/credit|classification|ml/i.test(p.category)) return "Machine Learning";
  if (/document|ocr/i.test(p.category)) return "Document AI";
  if (/vision/i.test(p.category)) return "Computer Vision";
  return p.category;
}

export function Projects() {
  const filters = useMemo(() => {
    const groups = Array.from(new Set(projects.map(projectGroup)));
    return ["All", ...groups];
  }, []);

  const [activeFilter, setActiveFilter] = useState("All");
  const filtered = useMemo(
    () => (activeFilter === "All" ? projects : projects.filter((p) => projectGroup(p) === activeFilter)),
    [activeFilter],
  );

  const [lead, ...rest] = filtered;
  const headingTitle = `${countWord(projects.length)} ${projects.length === 1 ? "system" : "systems"}, written up as case studies.`;

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line bg-bg2">
      <div className="wrap flex flex-col gap-8 py-20 md:py-24">
        <SectionHeading
          id="projects-title"
          index="02"
          label="Selected work"
          title={headingTitle}
          aside="Each one covers the problem, the architecture, what was hard, and what it measurably changed."
        />

        <div role="tablist" aria-label="Filter case studies" className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const on = f === activeFilter;
            const count = f === "All" ? projects.length : projects.filter((p) => projectGroup(p) === f).length;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActiveFilter(f)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 font-mono text-[12px] transition-colors ${
                  on
                    ? "border-ink bg-ink text-bg"
                    : "border-line2 bg-card text-body hover:border-ink/40 hover:text-ink"
                }`}
              >
                {f}
                <span className={on ? "text-bg/75" : "text-dim"}>{count}</span>
              </button>
            );
          })}
        </div>

        {lead && (
          <Reveal>
            <Link
              href={caseHref(lead)}
              className="card group grid gap-8 p-6 transition-colors hover:border-line2 sm:p-9 lg:grid-cols-2 lg:gap-10"
            >
              <div className="flex flex-col gap-4">
                <p className="kicker">
                  {lead.category} · {lead.domain} · {lead.status}
                </p>
                <h3 className="text-[26px] font-semibold leading-tight tracking-tight text-ink sm:text-[30px]">{lead.title}</h3>
                <p className="text-body">{lead.summary}</p>
                <p className="font-mono text-[12px] text-dim">{lead.stack.slice(0, 6).join(" · ")}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 font-medium text-accent">
                  Read the case study
                  <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
              <MiniFlow project={lead} />
            </Link>
          </Reveal>
        )}

        {rest.length > 0 && (
          <ul className="grid gap-5 md:grid-cols-2">
            {rest.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 2) * 0.06}>
                <Link href={caseHref(p)} className="card group flex h-full flex-col gap-3 p-6 transition-colors hover:border-line2 sm:p-7">
                  <p className="kicker">
                    {p.category} · {p.domain}
                  </p>
                  <h3 className="text-[21px] font-semibold leading-snug tracking-tight text-ink">{p.title}</h3>
                  <p className="text-[15px] text-body">{p.summary}</p>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                    {p.metric ? (
                      <p className="text-sm text-mute">
                        <span className="mr-1.5 text-[22px] font-semibold tracking-tight text-ink">{p.metric.value}</span>
                        {p.metric.label}
                      </p>
                    ) : (
                      <p className="font-mono text-[12px] text-dim">{p.stack.slice(0, 4).join(" · ")}</p>
                    )}
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
                      Case study
                      <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        )}

        <Reveal>
          <div className="mt-4 border-t border-line2 pt-8">
            <h3 className="eyebrow mb-4">Also built</h3>
            <ul className="grid gap-x-8 gap-y-5 md:grid-cols-3">
              {moreWork.map((w) => (
                <li key={w.title}>
                  <p className="font-medium text-ink">{w.title}</p>
                  <p className="mt-1 text-sm text-mute">{w.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Compact, decorative-free summary of the architecture: one chip per layer, focus highlighted. */
function MiniFlow({ project }: { project: Project }) {
  const { layers, focus } = project.architecture;
  return (
    <div aria-hidden className="flex flex-col justify-center gap-3 rounded-[10px] border border-line bg-bg p-5 font-mono text-[12px] sm:p-6">
      {layers.map((layer, i) => (
        <div key={layer.name} className="flex items-center gap-3">
          <span className="w-[68px] shrink-0 text-dim">{layer.name}</span>
          <span className="flex flex-wrap gap-2">
            {layer.nodes.map((n) => (
              <span
                key={n.id}
                className={`rounded-md border px-2.5 py-1.5 ${
                  n.id === focus ? "border-accent bg-accent-soft text-accent-ink" : "border-line2 bg-card text-body"
                }`}
              >
                {n.label}
              </span>
            ))}
          </span>
          {i < layers.length - 1 && <span className="sr-only">then</span>}
        </div>
      ))}
    </div>
  );
}
