"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, X } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AchievementsSection() {
  const [preview, setPreview] = useState<{ src: string; title: string; caption?: string } | null>(
    null
  );
  const { academicAward, hackathon, codingProfiles } = portfolioConfig.achievements;

  return (
    <section
      id="achievements"
      className="max-w-[1120px] mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-[var(--border)]"
    >
      <SectionHeader index="04" label="Achievements" title="Recognition" />

      <div className="space-y-8">
        {/* MSME 5.0 Hackathon Winner — real banner + crisp facts */}
        <article className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 items-center">
          {hackathon.imageUrl && (
            <button
              type="button"
              onClick={() =>
                setPreview({
                  src: hackathon.imageUrl,
                  title: `${hackathon.title} — RecycloX`,
                  caption: hackathon.grantNote,
                })
              }
              className="md:col-span-6 relative aspect-[16/9] w-full rounded-lg overflow-hidden border border-[var(--border)] bg-white cursor-pointer group"
            >
              <Image
                src={hackathon.imageUrl}
                alt="MSME Idea Hackathon 5.0 — RecycloX"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-contain p-1 transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
          )}

          <div className="md:col-span-6 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
              31 March 2026 · Ref IDEATS035770
            </p>
            <h3 className="font-serif text-2xl sm:text-[1.85rem] font-medium text-[var(--ink)] leading-snug">
              {hackathon.title}
            </h3>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {hackathon.project}. Sanctioned a <strong>₹15 lakh</strong> product development grant
              for the five-member team (not an individual cash prize).
            </p>
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">
              Mentor: Dr. K. Rajendra Prasad, HoD, CSE (Data Science)
            </p>
          </div>
        </article>

        {/* Academic Excellence + Competitive Programming row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Academic Excellence Award */}
          <article className="md:col-span-5 rounded-xl border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-bg)] p-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                Academic Excellence Award
              </p>
              <p className="mt-3 font-serif text-5xl font-medium text-[var(--ink)] tracking-tight">
                {academicAward.gpaValue.toFixed(1)}
                <span className="text-xl text-[var(--ink-muted)] font-normal"> / 10</span>
              </p>
              <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                Award-associated GPA (distinct from 8.9/10 cumulative CGPA).
              </p>
            </div>
          </article>

          {/* Competitive Programming hairline list */}
          <div className="md:col-span-7 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <div className="flex items-baseline justify-between mb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Problem Solving
              </p>
              <p className="font-serif text-2xl font-medium text-[var(--ink)]">450+ solved</p>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {codingProfiles.map((p) => (
                <div
                  key={p.id}
                  className="py-3 flex items-baseline justify-between gap-4 text-sm"
                >
                  <div>
                    <span className="font-medium text-[var(--ink)]">{p.platform}</span>
                    {p.secondaryDetail && (
                      <span className="ml-2 text-xs text-[var(--ink-muted)]">
                        {p.secondaryDetail}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0 font-mono text-xs text-[var(--ink)]">
                    <span>{p.metric}</span>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.platform} profile`}
                        className="text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3 sm:p-4"
          >
            <button
              type="button"
              onClick={() => setPreview(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-md bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--ink)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-white">
              <Image
                src={preview.src}
                alt={preview.title}
                fill
                sizes="(max-width: 768px) 95vw, 900px"
                className="object-contain"
              />
            </div>
            {preview.caption && (
              <p className="pt-3 px-1 text-xs text-[var(--ink-muted)]">{preview.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
