import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-hidden">
      <div
        className="absolute w-[420px] h-[420px] rounded-full bg-[#E6E0F8]/60 dark:bg-[#7954C7]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-lg">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-[var(--accent-violet)] mb-4">
          Error 404 — Page Not Found
        </p>
        <h1 className="font-serif text-6xl sm:text-7xl font-semibold tracking-tight mb-5">
          Lost in the{" "}
          <span className="italic text-[var(--accent-violet)]">archive</span>.
        </h1>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed mb-8">
          This route doesn&apos;t exist, or the idea moved somewhere new. Let&apos;s bring you
          back to the main experience.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-full bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024] px-7 py-3.5 text-sm font-medium tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-transform"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Portfolio
        </Link>
      </div>
    </main>
  );
}
