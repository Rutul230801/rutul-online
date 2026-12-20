import { Plus } from "lucide-react";
import { faq } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * Visible FAQ. Answers stay in the HTML even when collapsed (native <details>),
 * so crawlers and AI assistants can read them; the same text feeds FAQPage schema.
 */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-bg2">
      <div className="wrap grid gap-12 py-24 md:py-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <SectionHeading id="faq-title" index="06" label="FAQ" title="Questions people ask me." className="self-start lg:sticky lg:top-28" />
        <Reveal delay={0.1}>
          <div className="border-b border-line">
            {faq.map((item, i) => (
              <details key={item.q} open={i === 0} className="group border-t border-line">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-[17px] font-medium transition-colors text-ink hover:text-accent [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <Plus
                    size={18}
                    aria-hidden
                    className="shrink-0 text-mute transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-[68ch] pb-6 leading-relaxed text-body">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
