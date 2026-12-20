import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { LinkOrNote } from "@/components/LinkOrNote";
import { ShareButton } from "@/components/ShareButton";
import { projects, site } from "@/data/content";
import { buildCaseStudyData } from "@/lib/structuredData";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return {};
  const title = `${p.seoTitle ?? p.title} | ${site.name}`;
  const description = p.seoDescription ?? p.summary;
  const path = `/projects/${p.slug}/`;
  const ogImage = `/og/${p.slug}.png`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "article", url: path, title, description, images: [{ url: ogImage, width: 1200, height: 630, alt: p.title }] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line pt-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
      <h2 className="font-mono text-[13px] text-mute">{label}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function CaseStudy({ params }: Params) {
  const index = projects.findIndex((x) => x.slug === params.slug);
  if (index < 0) notFound();
  const p = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const documented = p.implementation.filter((r) => r.v);
  const pageUrl = `${site.url}/projects/${p.slug}/`;

  return (
    <>
      <div aria-hidden className="progress-bar fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-accent motion-reduce:hidden" />
      <Nav />
      <main id="main" className="wrap flex max-w-[1100px] flex-col gap-10 pb-24 pt-10">
        <nav aria-label="Breadcrumb" className="font-mono text-[13px] text-mute">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/" className="hover:text-ink">Home</Link> /</li>
            <li><Link href="/#projects" className="hover:text-ink">Projects</Link> /</li>
            <li aria-current="page" className="text-ink">{p.title}</li>
          </ol>
        </nav>

        <header className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="kicker">Case study {String(index + 1).padStart(2, "0")} · {p.category}</p>
            <ShareButton title={p.title} url={pageUrl} />
          </div>
          <h1 className="max-w-[22ch] text-[36px] font-semibold leading-[1.06] tracking-tightest text-ink sm:text-[50px]">{p.title}</h1>
          <p className="max-w-[62ch] text-lg text-body sm:text-xl">{p.summary}</p>
          <dl className="mt-2 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4 [&>div]:bg-card">
            {[
              ["Organisation", p.org],
              ["Domain", p.domain],
              ["Status", p.status],
              ["Period", p.period],
            ].map(([k, v]) => (
              <div key={k} className="px-5 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.05em] text-dim">{k}</dt>
                <dd className="mt-1 flex items-center gap-2 text-[15px] text-ink">
                  {k === "Status" && /production|live/i.test(v) && <span aria-hidden className="h-[7px] w-[7px] rounded-full bg-live" />}
                  {v}
                </dd>
              </div>
            ))}
          </dl>
          <ul aria-label="Technologies" className="flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
        </header>

        <Block label="The problem">
          <p className="max-w-prose text-[17px] leading-relaxed text-body">{p.problem}</p>
        </Block>

        <Block label="The solution">
          <ul className="flex max-w-prose flex-col gap-3 text-[17px] leading-relaxed text-body">
            {p.solution.map((s) => (
              <li key={s} className="flex gap-3"><span aria-hidden className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-accent" />{s}</li>
            ))}
          </ul>
        </Block>

        <section className="flex flex-col gap-4 border-t border-line pt-10">
          <h2 className="font-mono text-[13px] text-mute">System architecture</h2>
          <ArchitectureDiagram layers={p.architecture.layers} focus={p.architecture.focus} title={p.title} />
        </section>

        <Block label="Technical implementation">
          <dl className="divide-y divide-line border-y border-line">
            {documented.map((r) => (
              <div key={r.k} className="grid gap-1 py-4 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-6">
                <dt className="font-medium text-ink">{r.k}</dt>
                <dd className="text-body">{r.v}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block label="Engineering challenges">
          <ul className="grid gap-4 md:grid-cols-2">
            {p.challenges.map((c) => (
              <li key={c.title} className="card p-6">
                <h3 className="font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-[15px] text-body">{c.text}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block label="Results">
          <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {p.results.map((r) => (
              <li key={r.label} className="bg-card p-5">
                <p className="text-[28px] font-semibold tracking-tight text-ink">{r.value}</p>
                <p className="mt-1 text-sm text-mute">{r.label}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block label="My contribution">
          <p className="mb-3 text-ink">{p.role}</p>
          <ul className="flex max-w-prose flex-col gap-2 text-body">
            {p.contribution.map((c) => (
              <li key={c} className="flex gap-3"><span aria-hidden className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-dim" />{c}</li>
            ))}
          </ul>
        </Block>

        <Block label="Resources">
          <ul className="flex flex-col gap-2">
            <li className="text-sm text-body">Architecture diagram: on this page</li>
            {p.resources.map((r) => (
              <li key={r.label}><LinkOrNote {...r} /></li>
            ))}
          </ul>
        </Block>

        <aside className="card mt-4 flex flex-wrap items-center justify-between gap-5 p-7">
          <p className="text-lg font-medium text-ink">Working on something similar?</p>
          <Link href="/#contact" className="btn-primary">Let&apos;s talk <ArrowRight size={16} aria-hidden /></Link>
        </aside>

        <nav aria-label="More case studies" className="grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          <Link href={`/projects/${prev.slug}/`} className="group flex flex-col gap-1">
            <span className="inline-flex items-center gap-1 font-mono text-[12px] text-dim"><ArrowLeft size={13} aria-hidden /> Previous</span>
            <span className="font-medium text-ink group-hover:text-accent">{prev.title}</span>
          </Link>
          <Link href={`/projects/${next.slug}/`} className="group flex flex-col gap-1 sm:items-end sm:text-right">
            <span className="inline-flex items-center gap-1 font-mono text-[12px] text-dim">Next <ArrowRight size={13} aria-hidden /></span>
            <span className="font-medium text-ink group-hover:text-accent">{next.title}</span>
          </Link>
        </nav>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildCaseStudyData(p)) }} />
    </>
  );
}
