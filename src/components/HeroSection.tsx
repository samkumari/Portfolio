import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="home"
      className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
        {/* Left column: calm, direct, concise */}
        <div className="md:col-span-7 order-2 md:order-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-5">
            CSE (Data Science) · Hyderabad
          </p>

          <h1 className="font-serif text-[clamp(2.8rem,6vw,4.75rem)] leading-[1.03] tracking-[-0.025em] font-medium text-[var(--ink)]">
            Sowmya Kumari
          </h1>

          <p className="mt-5 text-base sm:text-[1.125rem] text-[var(--ink-secondary)] leading-[1.6] max-w-[36ch]">
            Building practical systems across data science, AI, and software. MSME 5.0 Hackathon
            winner and Technical Head at e-DAM.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--ink)] text-[var(--bg)] px-5 py-2.5 text-sm font-medium hover:opacity-88 transition-opacity"
            >
              <span>View Work</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href={portfolioConfig.personal.resumeUrl}
              download={portfolioConfig.personal.resumeFilename}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] text-[var(--ink)] px-5 py-2.5 text-sm font-medium hover:bg-[var(--surface-muted)] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Resume</span>
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[var(--ink-muted)]">
            {portfolioConfig.socials.github && (
              <a
                href={portfolioConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink)] transition-colors"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={portfolioConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--ink)] transition-colors"
            >
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${portfolioConfig.socials.email}`}
              className="inline-flex items-center gap-1 hover:text-[var(--ink)] transition-colors"
            >
              {portfolioConfig.socials.email}
            </a>
          </div>
        </div>

        {/* Right column: clean, unobstructed real portrait */}
        <div className="md:col-span-5 order-1 md:order-2 flex md:justify-end">
          <figure className="w-full max-w-[340px]">
            <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface-muted)]">
              <Image
                src={portfolioConfig.personal.portraitUrl}
                alt="Sowmya Kumari"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 340px"
                className="object-cover object-[50%_18%]"
              />
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[var(--ink-muted)]">
              <span>IARE &apos;27</span>
              <span>CGPA 8.9/10</span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Concise key facts row */}
      <dl className="mt-16 pt-8 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-6">
        {[
          { value: "8.9/10", label: "Cumulative CGPA" },
          { value: "9.6/10", label: "Academic Excellence GPA" },
          { value: "450+", label: "DSA problems solved" },
          { value: "₹15 Lakh", label: "MSME 5.0 team grant" },
        ].map((stat) => (
          <div key={stat.label}>
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
              {stat.label}
            </dt>
            <dd className="mt-1 font-serif text-2xl sm:text-[1.9rem] font-medium text-[var(--ink)] tracking-tight">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
