import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: `Privacy | ${site.name}`,
  description: "How rutul.online handles the details you send through the contact form.",
  alternates: { canonical: "/privacy/" },
  openGraph: { url: "/privacy/", title: `Privacy | ${site.name}` },
};

export default function Privacy() {
  return (
    <>
      <Nav />
      <main id="main" className="wrap flex max-w-[760px] flex-col gap-5 pb-24 pt-14 text-[17px] leading-relaxed text-body">
        <h1 className="h2">Privacy</h1>
        <p>This site has no analytics, advertising or tracking cookies.</p>
        <p>
          If you use the contact form, the name, email, company, project type and description you enter are used only to reply to you. They are
          delivered to my inbox (directly, or through a form-delivery service when one is configured) and are never sold or shared.
        </p>
        <p>
          To have your message deleted, email <a className="link-u" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <Link href="/" className="link-u self-start">Back to the portfolio</Link>
      </main>
      <Footer />
    </>
  );
}
