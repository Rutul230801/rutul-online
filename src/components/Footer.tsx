import Link from "next/link";
import { lastUpdated, nav, site } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-8 py-12 text-sm md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="font-semibold text-ink">{site.name}</p>
          <p className="mt-1 text-mute">
            {site.role} · {site.city}, India
          </p>
          <a href={`mailto:${site.email}`} className="link-u mt-3 inline-block">
            {site.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6">
            {nav.map((n) => (
              <li key={n.id}>
                <Link href={`/#${n.id}`} className="inline-block py-1.5 text-mute hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex flex-col">
          <li>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 text-mute hover:text-ink">LinkedIn</a>
          </li>
          {site.github && (
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 text-mute hover:text-ink">GitHub</a>
            </li>
          )}
          <li>
            <a href={site.resume} download className="inline-block py-1.5 text-mute hover:text-ink">Résumé (PDF)</a>
          </li>
          <li>
            <Link href="/privacy/" className="inline-block py-1.5 text-mute hover:text-ink">Privacy</Link>
          </li>
        </ul>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 border-t border-line py-6 text-[13px] text-dim">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>
          Last updated <time dateTime={lastUpdated.iso}>{lastUpdated.label}</time>
        </span>
      </div>
    </footer>
  );
}
