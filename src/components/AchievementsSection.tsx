"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  ChevronDown,
  Code2,
  ExternalLink,
  Eye,
  Medal,
  Trophy,
  X,
} from "lucide-react";
import { portfolioConfig, type GalleryPhoto } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";

function LaurelWreathSVG() {
  return (
    <svg
      viewBox="0 0 220 120"
      className="w-44 sm:w-52 h-auto text-[#C6A76B]"
      fill="none"
      aria-hidden="true"
    >
      {/* Left branch stem */}
      <motion.path
        d="M98 106 C58 98 34 68 42 22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Right branch stem */}
      <motion.path
        d="M122 106 C162 98 186 68 178 22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Symmetrical leaves */}
      {[
        "M74 92 C60 88 55 78 61 73",
        "M58 76 C45 72 40 61 48 56",
        "M47 56 C35 50 33 40 42 36",
        "M44 38 C36 30 39 21 48 22",
        "M146 92 C160 88 165 78 159 73",
        "M162 76 C175 72 180 61 172 56",
        "M173 56 C185 50 187 40 178 36",
        "M176 38 C184 30 181 21 172 22",
      ].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.25 + (i % 4) * 0.08 }}
        />
      ))}
    </svg>
  );
}

export function AchievementsSection() {
  const [storyExpanded, setStoryExpanded] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    caption?: string;
  } | null>(null);

  const { academicAward, hackathon, competitiveSummary, codingProfiles, gallery } =
    portfolioConfig.achievements;

  const availablePhotos: GalleryPhoto[] = gallery.filter((g) => Boolean(g.imageUrl));

  return (
    <section id="achievements" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeader
          number="04"
          eyebrow="Milestones That Matter"
          title="More than milestones. Moments that shaped me."
          description="Academic dedication, team-driven innovation, and steady algorithmic problem solving."
        />

        {/* Top two centerpiece cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Achievement 01 — Academic Excellence Award (Champagne Gold & Warm Ivory) */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative rounded-[2.2rem] border border-[#C6A76B]/55 bg-gradient-to-br from-[#FBF8F1] via-[#F7F1E3] to-[#EFE5CD]/70 dark:from-[#262019] dark:via-[#211B1C] dark:to-[#1C1622] p-7 sm:p-10 shadow-[var(--shadow-soft)] overflow-hidden flex flex-col justify-between"
          >
            {/* Subtle certificate double-line frame */}
            <div
              className="pointer-events-none absolute inset-3 rounded-[1.7rem] border border-[#C6A76B]/30"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-16 -right-16 w-52 h-52 rounded-full bg-[#C6A76B]/18 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#C6A76B]/20 border border-[#C6A76B]/40 px-3.5 py-1 font-mono text-[10px] tracking-[0.2em] uppercase text-[#8A6D33] dark:text-[#E4C98E]">
                  <Award className="w-3.5 h-3.5" />
                  {academicAward.label}
                </span>
                <span className="font-mono text-[11px] text-[#9A7B3E] dark:text-[#D4B87E]">
                  01
                </span>
              </div>

              {/* Laurel + GPA spotlight */}
              <div className="relative flex flex-col items-center text-center py-4">
                <LaurelWreathSVG />
                <div className="-mt-20 mb-4 flex flex-col items-center">
                  <div className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight gold-shimmer-text leading-none">
                    <AnimatedCounter value={academicAward.gpaValue} decimals={1} />
                  </div>
                  <span className="mt-1.5 font-mono text-xs tracking-[0.22em] uppercase text-[#8A6D33] dark:text-[#D4B87E]">
                    GPA / 10
                  </span>
                </div>
              </div>

              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-center text-[#2B2219] dark:text-[#F6F0E4] gold-shimmer-text">
                {academicAward.title}
              </h3>

              <p className="mt-4 text-sm sm:text-[15px] text-center text-[#5A4E3C] dark:text-[#D1C4B0] leading-relaxed max-w-md mx-auto">
                {academicAward.description}
              </p>
              <p className="mt-2.5 text-xs sm:text-[13px] italic text-center text-[#7A6A52] dark:text-[#B5A58E]">
                {academicAward.supportingLine}
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-5 border-t border-[#C6A76B]/30 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-wider uppercase text-[#8A6D33] dark:text-[#D4B87E]">
                {academicAward.note}
              </span>
              {academicAward.imageUrl && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: academicAward.imageUrl,
                      title: academicAward.title,
                      caption: academicAward.description,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A76B]/60 bg-white/75 dark:bg-[#2E251A] px-4 py-1.5 text-xs font-medium text-[#7A5E28] dark:text-[#E8CF9A] hover:bg-white cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View Award
                </button>
              )}
            </div>
          </motion.article>

          {/* Achievement 02 — MSME 5.0 Hackathon Winner (Deep Plum & Muted Gold) */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative rounded-[2.2rem] bg-[#30233D] dark:bg-[#1E1529] border border-[#C6A76B]/35 p-7 sm:p-10 text-[#F8F7F4] shadow-[var(--shadow-soft)] overflow-hidden flex flex-col justify-between"
          >
            <div
              className="pointer-events-none absolute -bottom-24 -right-20 w-64 h-64 rounded-full bg-[#7954C7]/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute top-0 left-0 w-44 h-44 rounded-full bg-[#C6A76B]/14 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#C6A76B]/20 border border-[#C6A76B]/45 px-3.5 py-1 font-mono text-[10px] tracking-[0.2em] uppercase text-[#E8CF9A]">
                  <Trophy className="w-3.5 h-3.5" />
                  {hackathon.label}
                </span>
                <span className="font-mono text-[11px] text-[#CBBFE0]">
                  {hackathon.date}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#C6A76B] to-[#96763C] text-[#22182D] flex items-center justify-center shadow-lg shrink-0">
                  <Trophy className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F8F7F4] leading-tight">
                    {hackathon.title}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9CFF0] mt-1">
                    Project: {hackathon.project}
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] text-[#D7CEE8] leading-relaxed">
                {hackathon.description}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {hackathon.highlights.map((hl) => (
                  <div
                    key={hl}
                    className="rounded-2xl bg-white/[0.06] border border-white/10 px-3.5 py-3 text-center"
                  >
                    <p className="font-display text-xs sm:text-[13px] font-medium text-[#F6F3FB]">
                      {hl}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-[#CBBFE0]/90 italic">
                {hackathon.grantNote}
              </p>

              {/* Expandable story */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setStoryExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-[#E8CF9A] hover:text-white transition-colors cursor-pointer"
                >
                  <span>{storyExpanded ? "Hide Story" : "Read Achievement Story"}</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-300",
                      storyExpanded && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence>
                  {storyExpanded && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden pt-3 text-sm text-[#D7CEE8] leading-relaxed"
                    >
                      {hackathon.expandedStory}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {hackathon.imageUrl && (
              <div className="relative z-10 mt-6 pt-5 border-t border-white/10 space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: hackathon.imageUrl,
                      title: `${hackathon.title} — ${hackathon.project}`,
                      caption: hackathon.grantNote,
                    })
                  }
                  className="group relative block w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#C6A76B]/35 bg-white cursor-pointer"
                >
                  <Image
                    src={hackathon.imageUrl}
                    alt={`${hackathon.title} — ${hackathon.project}`}
                    fill
                    sizes="(max-width: 1024px) 92vw, 540px"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: hackathon.imageUrl,
                        title: `${hackathon.title} — ${hackathon.project}`,
                        caption: hackathon.grantNote,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A76B]/50 px-4 py-1.5 text-xs font-medium text-[#E8CF9A] hover:bg-white/10 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Full Image
                  </button>
                </div>
              </div>
            )}
          </motion.article>
        </div>

        {/* Achievement 03 — Competitive Programming */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 rounded-[2.2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 sm:p-9 shadow-[var(--shadow-card)]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-[var(--border-subtle)]">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-violet)] mb-2">
                <Code2 className="w-3.5 h-3.5" />
                Achievement 03 • Competitive Programming
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                Consistent algorithmic practice.
              </h3>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-serif text-5xl sm:text-6xl font-semibold text-[var(--accent-violet)] leading-none">
                <AnimatedCounter value={competitiveSummary.totalProblems} suffix="+" />
              </span>
              <div className="text-left">
                <p className="font-display text-sm font-medium text-[var(--text-primary)]">
                  {competitiveSummary.label}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {competitiveSummary.sublabel}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {codingProfiles.map((profile) => {
              const isGfg = profile.accent === "gfg";
              const isLeet = profile.accent === "leetcode";
              return (
                <motion.div
                  key={profile.id}
                  whileHover={{ y: -4 }}
                  className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-6 flex flex-col justify-between transition-shadow hover:shadow-[var(--shadow-card)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={cn(
                          "w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold",
                          isGfg
                            ? "bg-[#2F8D46]/15 text-[#2F8D46] dark:text-[#6AD184]"
                            : isLeet
                            ? "bg-[#E89B2D]/18 text-[#B87414] dark:text-[#F2B85E]"
                            : "bg-[#C6A76B]/22 text-[#8A6D33] dark:text-[#E4C98E]"
                        )}
                      >
                        {isGfg ? "GFG" : isLeet ? "LC" : <Medal className="w-4 h-4" />}
                      </span>
                      {profile.url && (
                        <a
                          href={profile.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${profile.platform} profile`}
                          className="text-[var(--text-muted)] hover:text-[var(--accent-violet)] transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                    <p className="font-display text-sm font-medium text-[var(--text-secondary)]">
                      {profile.platform}
                    </p>
                    <p className="mt-1 font-serif text-3xl sm:text-[2.1rem] font-semibold text-[var(--text-primary)] tracking-tight">
                      {profile.metricValue ? (
                        <AnimatedCounter
                          value={profile.metricValue}
                          suffix={profile.metricSuffix}
                        />
                      ) : (
                        profile.metric
                      )}
                    </p>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                      {profile.detail}
                    </p>
                  </div>

                  {profile.secondaryDetail && (
                    <p className="mt-4 pt-3 border-t border-[var(--border-subtle)] font-mono text-[11px] text-[var(--text-muted)]">
                      {profile.secondaryDetail}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Optional Draggable Achievement Gallery — hidden gracefully when no authentic photos are supplied */}
        {availablePhotos.length > 0 && (
          <div className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)] mb-4">
              Verified Photo Gallery
            </p>
            <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
              {availablePhotos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: photo.imageUrl,
                      title: photo.title,
                      caption: photo.caption,
                    })
                  }
                  className="relative w-72 sm:w-80 aspect-[4/3] shrink-0 snap-start rounded-3xl overflow-hidden border border-[var(--border-subtle)] group cursor-pointer"
                >
                  <Image
                    src={photo.imageUrl}
                    alt={photo.title}
                    fill
                    sizes="320px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14101B]/85 to-transparent p-4 text-left">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#E6E0F8]">
                      {photo.category}
                    </p>
                    <p className="font-display text-sm font-medium text-white">
                      {photo.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Preview */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            key="achievement-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[90] bg-[#14101B]/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden bg-[#1D1727] border border-white/10 p-4"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/55 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black/30">
                <Image
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 800px"
                  className="object-contain"
                />
              </div>
              <div className="pt-4 px-2 pb-1 text-white">
                <h4 className="font-serif text-xl">{lightboxImage.title}</h4>
                {lightboxImage.caption && (
                  <p className="mt-1 text-sm text-[#CBBFE0]">{lightboxImage.caption}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
