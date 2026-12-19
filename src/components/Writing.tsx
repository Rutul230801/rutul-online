import { ArrowUpRight } from "lucide-react";
import { site, writing } from "@/data/content";
import { Reveal } from "./Reveal";

/** Open source & writing. Renders nothing until real repositories or articles are added. */
export function Writing() {
  if (writing.length === 0) return null;
  return (
    <section id="writing" aria-labelledby="writing-title" className="border-t border-line">
      <div className="wrap flex flex-col gap-8 py-20 md:py-24">
        <div>
          <p className="eyebrow mb-3">Open source &amp; writing</p>
          <h2 id="writing-title" className="h2">Notes and code in public.</h2>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {writing.map((w) => (
            <Reveal as="li" key={w.href}>
              <a href={w.href} target="_blank" rel="noopener noreferrer" className="card flex h-full flex-col gap-2 p-6 hover:border-line2">
                <span className="kicker">{w.kind}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-ink">
                  {w.title} <ArrowUpRight size={14} aria-hidden />
                </span>
                <span className="text-sm text-mute">{w.text}</span>
              </a>
            </Reveal>
          ))}
        </ul>
        {site.github && (
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="link-u self-start">
            More on GitHub
          </a>
        )}
      </div>
    </section>
  );
}
