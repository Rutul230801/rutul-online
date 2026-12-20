"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Check, ChevronDown, Copy, Loader2 } from "lucide-react";
import { contact, site } from "@/data/content";
import { SocialLinks } from "./SocialLinks";

/**
 * Contact form.
 *
 * The site is static (GitHub Pages), so messages are delivered through a
 * form-forwarding endpoint that sends an email notification to `site.email`.
 * Set NEXT_PUBLIC_FORM_ENDPOINT at build time to use a custom endpoint
 * (e.g. Formspree or Web3Forms). Otherwise it uses FormSubmit's AJAX endpoint,
 * which requires a single one-time email confirmation on the first submission.
 *
 * Spam protection: a hidden honeypot field plus a minimum fill time.
 */
const CUSTOM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";
const ENDPOINT = CUSTOM_ENDPOINT || `https://formsubmit.co/ajax/${site.email}`;
const MIN_FILL_MS = 2500;

type Fields = { name: string; email: string; company: string; type: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "sent" | "error" | "mail";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.length < 2) e.name = "Please enter your name.";
  if (!isEmail(f.email)) e.email = "Please enter a valid email address.";
  if (f.message.length < 20) e.message = "A couple of sentences helps — at least 20 characters.";
  if (f.message.length > 5000) e.message = "Please keep it under 5,000 characters.";
  return e;
}

export function Contact() {
  const started = useRef<number>(0);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [mailHref, setMailHref] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    started.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const fields: Fields = { name: get("name"), email: get("email"), company: get("company"), type: get("type"), message: get("message") };

    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }

    // Bots: filled the honeypot or submitted inhumanly fast. Drop quietly.
    if (get("website") || (started.current > 0 && Date.now() - started.current < MIN_FILL_MS)) {
      setStatus("sent");
      return;
    }

    const subject = `Project enquiry from ${fields.name}${fields.company ? ` (${fields.company})` : ""}`;
    const body = `${fields.message}\n\nProject type: ${fields.type || "—"}\nCompany: ${fields.company || "—"}\n\n— ${fields.name}\n${fields.email}`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMailHref(href);

    setStatus("sending");
    try {
      const payload = CUSTOM_ENDPOINT
        ? { ...fields, _subject: subject }
        : {
            Name: fields.name,
            Email: fields.email,
            Company: fields.company || "Not provided",
            "Project type": fields.type || "Not specified",
            Message: fields.message,
            _subject: subject,
            _replyto: fields.email,
            _template: "table",
            _captcha: "false",
          };
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json().catch(() => null);
      if (!res.ok || (result && result.success === "false")) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
      started.current = Date.now();
    } catch {
      setStatus("error");
    }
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

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`cf-${k}-err`} className="text-[13px] text-[#FFB4A8]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Fields) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `cf-${k}-err` : undefined });

  return (
    <section id="contact" aria-labelledby="contact-title" className="on-night bg-night text-white">
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="flex flex-col gap-6">
          <p className="eyebrow text-night-mute">07 — Contact</p>
          <h2 id="contact-title" className="max-w-[15ch] text-[38px] font-semibold leading-[1.05] tracking-tightest sm:text-[52px]">
            {contact.title}
          </h2>
          <p className="max-w-[46ch] text-lg text-[#C9CDD4]">{contact.lead}</p>

          <div className="flex flex-wrap items-center gap-2">
            <a href={`mailto:${site.email}`} className="break-all text-[20px] font-medium underline decoration-white/30 underline-offset-[6px] hover:decoration-white sm:text-[24px]">
              {site.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-11 items-center gap-1.5 rounded-lg px-3 text-sm text-night-mute transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </button>
          </div>

          <SocialLinks tone="dark" />

          {site.booking && (
            <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn self-start border border-white/30 text-white hover:border-white">
              Book a 30-minute call
            </a>
          )}
        </div>

        <form noValidate onSubmit={onSubmit} aria-describedby="cf-status" className="flex flex-col gap-4 rounded-card border border-night-line bg-night-2 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cf-name" className="text-[13px] text-night-mute">Name</label>
              <input id="cf-name" name="name" autoComplete="name" required className="field" {...aria("name")} />
              {err("name")}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cf-email" className="text-[13px] text-night-mute">Email</label>
              <input id="cf-email" name="email" type="email" autoComplete="email" required className="field" {...aria("email")} />
              {err("email")}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cf-company" className="text-[13px] text-night-mute">
                Company <span className="text-night-mute">(optional)</span>
              </label>
              <input id="cf-company" name="company" autoComplete="organization" className="field" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cf-type" className="text-[13px] text-night-mute">Project type</label>
              <div className="relative">
                <select id="cf-type" name="type" className="field appearance-none pr-10" defaultValue="">
                  <option value="" disabled>
                    Choose one
                  </option>
                  {contact.projectTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-night-mute" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cf-message" className="text-[13px] text-night-mute">Project description</label>
            <textarea id="cf-message" name="message" rows={5} required className="field resize-y" {...aria("message")} />
            {err("message")}
          </div>

          {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="cf-website">Website</label>
            <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn mt-1 bg-white font-semibold text-night hover:bg-[#E9E8E4] disabled:opacity-70"
          >
            {status === "sending" && <Loader2 size={16} aria-hidden className="animate-spin" />}
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          <div id="cf-status" aria-live="polite" className="min-h-[22px] text-[13px] leading-relaxed">
            {status === "idle" && (
              <p className="text-night-mute">
                I reply within two working days.{" "}
                <Link href="/privacy/" className="inline-block py-1 underline underline-offset-2 hover:text-white">Privacy</Link>
              </p>
            )}
            {status === "sent" && <p className="text-[#8FE3B9]">Thanks — your message is on its way. I&apos;ll reply by email.</p>}
            {status === "mail" && (
              <p className="text-night-mute">
                Your email app should open with the message ready to send.{" "}
                <a href={mailHref} className="underline underline-offset-2 hover:text-white">Open it again</a>.
              </p>
            )}
            {status === "error" && (
              <p className="text-[#FFB4A8]">
                Sorry — the message didn&apos;t go through.{" "}
                <a href={mailHref} className="underline underline-offset-2">Send it by email instead</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
