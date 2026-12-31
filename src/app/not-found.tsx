import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[var(--bg)] text-[var(--ink)]">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-3">
        404
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight mb-4">
        Page not found
      </h1>
      <p className="text-sm sm:text-base text-[var(--ink-secondary)] mb-7 max-w-sm">
        That link doesn&apos;t exist on this site.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-md bg-[var(--ink)] text-[var(--bg)] px-5 py-2.5 text-sm font-medium hover:opacity-88 transition-opacity"
      >
        <ArrowLeft className="w-4 h-4" />
        Back home
      </Link>
    </main>
  );
}
