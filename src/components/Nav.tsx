"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { nav, site } from "@/data/content";

/**
 * Sticky top bar. On the homepage it tracks the section in view; on case-study
 * pages the same links point back to homepage sections. No animation library:
 * the active underline and mobile menu are plain CSS.
 */
export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string>(onHome ? "home" : "projects");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!onHome) return;
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const updateActive = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.35, 280);
      let current = sections[0].id;
      for (const s of sections) {
        if (s.offsetTop <= marker) current = s.id;
      }
      // Always highlight Contact when scrolled to the bottom of the page.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [onHome]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    firstMobileLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const closeMenu = () => setOpen(false);
  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
          scrolled || open ? "border-line bg-bg/95 backdrop-blur" : "border-transparent bg-bg"
        }`}
      >
        <nav aria-label="Main" className="wrap flex h-16 items-center gap-1">
          <a href={href("home")} className="mr-auto flex min-h-[44px] items-center gap-2.5 whitespace-nowrap font-semibold tracking-tight text-ink">
            <span aria-hidden className="grid h-7 w-7 place-items-center rounded-[7px] bg-ink text-[11px] font-semibold tracking-wide text-bg">
              RP
            </span>
            {site.name}
          </a>

          <ul className="hidden items-center lg:flex">
            {nav.map((n) => {
              const isActive = active === n.id;
              return (
                <li key={n.id}>
                  <a
                    href={href(n.id)}
                    aria-current={isActive ? (onHome ? "location" : "page") : undefined}
                    className={`relative block px-3 py-2.5 text-sm transition-colors hover:text-ink ${isActive ? "text-ink" : "text-mute"}`}
                  >
                    {n.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3 bottom-1 h-[1.5px] origin-left bg-accent transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <a href={site.resume} download className="btn-secondary ml-3 hidden min-h-[40px] px-4 text-sm sm:inline-flex">
            <Download size={15} aria-hidden />
            Résumé
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink lg:hidden"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </nav>

        <div
          id="mobile-menu"
          aria-hidden={!open}
          className={`grid overflow-hidden border-t transition-[grid-template-rows,opacity,border-color] duration-200 ease-out lg:hidden ${
            open ? "grid-rows-[1fr] border-line opacity-100" : "pointer-events-none grid-rows-[0fr] border-transparent opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <ul className="wrap flex flex-col py-2">
              {nav.map((n, i) => (
                <li key={n.id}>
                  <a
                    ref={i === 0 ? firstMobileLinkRef : undefined}
                    href={href(n.id)}
                    tabIndex={open ? undefined : -1}
                    onClick={closeMenu}
                    className={`flex min-h-[48px] items-center text-lg ${active === n.id ? "font-medium text-ink" : "text-mute"}`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="py-3">
                <a href={site.resume} download tabIndex={open ? undefined : -1} className="btn-secondary w-full">
                  <Download size={16} aria-hidden />
                  Download résumé (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </header>
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => {
            closeMenu();
            toggleRef.current?.focus();
          }}
          className="fixed inset-0 top-16 z-30 bg-ink/20 backdrop-blur-[1px] lg:hidden"
        />
      )}
    </>
  );
}
