import { testimonials } from "@/data/content";
import { Reveal } from "./Reveal";

/** Genuine, permitted feedback only. Renders nothing while the list is empty. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section aria-labelledby="testimonials-title" className="border-t border-line">
      <div className="wrap flex flex-col gap-8 py-20 md:py-24">
        <h2 id="testimonials-title" className="h2">What people I&apos;ve worked with say.</h2>
        <ul className="grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <Reveal as="li" key={t.name}>
              <figure className="card h-full p-7">
                <blockquote className="text-lg text-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-mute">
                  {t.name} · {t.title}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
