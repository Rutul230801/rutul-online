import { services } from "@/data/content";
import { Reveal } from "./Reveal";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-line">
      <div className="wrap grid gap-12 py-24 md:py-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <Reveal>
          <p className="eyebrow mb-4">05 — What I do</p>
          <h2 id="services-title" className="h2 max-w-[16ch]">
            From idea to a system people rely on.
          </h2>
        </Reveal>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 2) * 0.06} className="border-t border-line py-5">
              <h3 className="mb-1.5 text-[17px] font-semibold">{s.title}</h3>
              <p className="text-[15px] text-mute">{s.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
