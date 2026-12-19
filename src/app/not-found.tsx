import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-screen flex-col items-start justify-center gap-6">
      <p className="eyebrow">404</p>
      <h1 className="h2">This page doesn&apos;t exist.</h1>
      <Link href="/" className="link-u">
        Back to the portfolio →
      </Link>
    </main>
  );
}
