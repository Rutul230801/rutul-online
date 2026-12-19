import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "article" | "li";
};

/**
 * Subtle fade-up as a block scrolls into view.
 *
 * Pure CSS (scroll-driven animation, see `.reveal` in globals.css): content is
 * always visible without JavaScript and to crawlers, browsers that support
 * `animation-timeline: view()` get the motion, and it is disabled under
 * prefers-reduced-motion.
 */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: Props) {
  const style = delay ? ({ "--reveal-delay": `${delay * 100}%` } as CSSProperties) : undefined;
  return (
    <Tag className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  );
}
