"use client";

import { useState } from "react";
import type { ArchLayer } from "@/data/content";

type Props = { layers: ArchLayer[]; focus: string; title: string };

/**
 * Interactive architecture diagram: layers left → right (top → bottom on
 * phones). Every node is a real button; its explanation appears in a live
 * region below, so it works by mouse, touch, keyboard and screen reader.
 */
export function ArchitectureDiagram({ layers, focus, title }: Props) {
  const all = layers.flatMap((l) => l.nodes);
  const [selected, setSelected] = useState(focus);
  const node = all.find((n) => n.id === selected) ?? all[0];

  return (
    <figure className="flex flex-col gap-4">
      <div
        role="group"
        aria-label={`${title} — system architecture`}
        className="card p-4 sm:p-6"
      >
        <ol className="grid gap-5 md:grid-flow-col md:auto-cols-fr md:gap-0">
          {layers.map((layer, li) => (
            <li key={layer.name} className="relative flex flex-col gap-2.5 md:px-3 md:first:pl-0 md:last:pr-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-dim">
                {String(li + 1).padStart(2, "0")} {layer.name}
              </p>
              <ul className="flex flex-col gap-2.5">
                {layer.nodes.map((n) => {
                  const on = n.id === selected;
                  return (
                    <li key={n.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => setSelected(n.id)}
                        className={`w-full rounded-lg border px-3.5 py-3 text-left transition-colors ${
                          on ? "border-accent bg-accent-soft" : "border-line2 bg-card hover:border-ink/40"
                        }`}
                      >
                        <span className={`block text-[14px] font-medium ${on ? "text-accent-ink" : "text-ink"}`}>{n.label}</span>
                        {n.sub && <span className="mt-0.5 block font-mono text-[11px] text-dim">{n.sub}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {li < layers.length - 1 && (
                <>
                  <span aria-hidden className="absolute -right-[7px] top-9 hidden text-dim md:block">
                    →
                  </span>
                  <span aria-hidden className="mx-auto font-mono text-dim md:hidden">
                    ↓
                  </span>
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
      <figcaption aria-live="polite" className="rounded-[10px] bg-accent-soft px-5 py-4 text-[15px] text-accent-ink">
        <strong className="font-semibold">{node.label}.</strong> {node.detail}
        <span className="mt-1 block font-mono text-[11px] text-accent-ink/80">Select any component to see what it does.</span>
      </figcaption>
    </figure>
  );
}
