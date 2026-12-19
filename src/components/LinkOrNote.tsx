import { ArrowUpRight } from "lucide-react";
import type { Link } from "@/data/content";

/** Renders a real link when an href exists, otherwise a quiet note — never a dead button. */
export function LinkOrNote({ label, href, note }: Link) {
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1 text-sm">
        {label}
        <ArrowUpRight size={14} aria-hidden />
      </a>
    );
  }
  return (
    <span className="text-sm text-dim">
      {label}: {note}
    </span>
  );
}
