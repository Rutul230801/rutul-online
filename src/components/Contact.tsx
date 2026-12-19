"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { contact, site } from "@/data/content";
import { Reveal } from "./Reveal";

type Status = { kind: "idle" } | { kind: "error"; msg: string } | { kind: "ready"; href: string };

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  /**
   * GitHub Pages is static hosting, so the form composes an email in the
   * visitor's mail app instead of posting to a server. It never claims a
   * message was sent.
   */
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !isEmail(email) || message.length < 10) {
      setStatus({ kind: "error", msg: "Please add your name, a valid email and a few words about the project." });
      return;
    }
    const subject = `Project enquiry from ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({ kind: "ready", href });
    window.location.href = href;
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="border-t border-line bg-bg2">
      <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[72px]">
        <Reveal className="flex flex-col gap-6">
          <p className="eyebrow">07 — Contact</p>
          <h2 className="max-w-[14ch] text-[40px] font-semibold leading-[1.02] tracking-tightest sm:text-[60px]">{contact.title}</h2>
          <p className="max-w-[46ch] text-lg text-mute">{contact.lead}</p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="break-all border-b border-accent pb-1 text-[22px] font-medium tracking-tight transition-colors hover:text-accent sm:text-[28px]"
            >
              {site.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-11 items-center gap-1.5 rounded-md px-3 text-sm text-mute transition-colors hover:bg-white/[0.04] hover:text-ink"
              aria-label="Copy email address"
            >
              {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-3 text-[15px]">
            <a className="link-u inline-flex items-center gap-1" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={14} aria-hidden />
            </a>
            {site.github && (
              <a className="link-u inline-flex items-center gap-1" href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={14} aria-hidden />
              </a>
            )}
            <a className="text-mute transition-colors hover:text-ink" href={`tel:${site.phone.replace(/\s/g, "")}`}>
              {site.phone}
            </a>
          </div>

          <p className="inline-flex items-center gap-2 text-sm text-soft">
            <span aria-hidden className="h-[7px] w-[7px] rounded-full bg-emerald-400" />
            {contact.availability}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form noValidate onSubmit={onSubmit} className="flex flex-col gap-[18px] rounded-[14px] border border-line bg-card p-6 sm:p-8">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cf-name" className="text-[13px] text-mute">Name</label>
              <input id="cf-name" name="name" autoComplete="name" required className="field" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cf-email" className="text-[13px] text-mute">Email</label>
              <input id="cf-email" name="email" type="email" autoComplete="email" required className="field" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cf-msg" className="text-[13px] text-mute">What are you building?</label>
              <textarea id="cf-msg" name="message" rows={5} required className="field resize-y" />
            </div>

            <button
              type="submit"
              className="min-h-[48px] rounded-md bg-accent px-5 text-[15px] font-semibold text-bg transition-transform hover:-translate-y-px"
            >
              Send message
            </button>

            <div aria-live="polite" className="min-h-[20px] text-[13px]">
              {status.kind === "error" && <p className="text-rose-300">{status.msg}</p>}
              {status.kind === "ready" && (
                <p className="text-mute">
                  Your email app should open with the message ready to send.{" "}
                  <a href={status.href} className="link-u">Open it again</a> or write to {site.email}.
                </p>
              )}
              {status.kind === "idle" && <p className="text-dim">Opens your email app with your message filled in.</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
