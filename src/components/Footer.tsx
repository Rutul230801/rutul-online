import { site } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap justify-between gap-3 py-7 text-[13px] text-dim">
        <span>
          © {new Date().getFullYear()} {site.name} · {site.role}
        </span>
        <a href="#home" className="text-mute transition-colors hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
