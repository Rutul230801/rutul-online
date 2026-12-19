import { beyond, process } from "@/data/content";
import { Reveal } from "./Reveal";

/** The human side: how Rutul works, and who he is outside work. */
export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="border-t border-line">
      <div className="wrap grid gap-14 py-24 md:py-28 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">How I work</p>
            <h2 id="approach-title" className="h2 mb-10 max-w-[16ch]">
              Calm process, honest numbers.
            </h2>
          </Reveal>
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={(i % 2) * 0.06} className="border-t border-line py-6">
                <span className="mb-3 block font-mono text-[13px] text-warm">Step {i + 1}</span>
                <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                <p className="text-[15px] leading-relaxed text-mute">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1} className="self-start rounded-[18px] border border-warm/25 bg-gradient-to-b from-warm/[0.07] to-transparent p-7 sm:p-9">
          <p className="eyebrow mb-4 !text-warm">Off the clock</p>
          <h3 className="mb-4 text-[26px] font-semibold leading-tight tracking-tight">{beyond.title}</h3>
          <p className="mb-6 leading-relaxed text-soft">{beyond.text}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Interests">
            {beyond.interests.map((t) => (
              <li key={t} className="rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-ink">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
