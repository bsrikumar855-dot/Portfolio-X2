import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Not found - Shreekumar B", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-5 text-center">
      <p className="font-serif text-8xl italic text-brand">404</p>
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground">That page doesn&apos;t exist.</p>
      <Link href="/" className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">
        Back to the portfolio
      </Link>
    </main>
  );
}
