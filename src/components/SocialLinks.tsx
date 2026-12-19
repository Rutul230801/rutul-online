import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/content";

/** LinkedIn, GitHub (only when a URL is set) and email. */
export function SocialLinks({ tone = "light" }: { tone?: "light" | "dark" }) {
  const cls =
    tone === "dark"
      ? "inline-flex min-h-[44px] items-center gap-1 text-[#C9CDD4] transition-colors hover:text-white"
      : "inline-flex min-h-[44px] items-center gap-1 text-mute transition-colors hover:text-ink";
  return (
    <ul aria-label="Profiles and email" className="flex flex-wrap gap-x-6 font-mono text-[13px]">
      <li>
        <a className={cls} href={site.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <ArrowUpRight size={13} aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </li>
      {site.github && (
        <li>
          <a className={cls} href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight size={13} aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      )}
      <li>
        <a className={cls} href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </li>
    </ul>
  );
}
