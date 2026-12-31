"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Calendar,
  ExternalLink,
  X,
} from "lucide-react";
import { portfolioConfig, type CertificationItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const certifications: readonly CertificationItem[] = portfolioConfig.certifications;
  const scrollTrack = (dir: "left" | "right") => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: dir === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-28 bg-[var(--bg-secondary)]/55 border-y border-[var(--border-subtle)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <SectionHeader
            number="07"
            eyebrow="Always Learning"
            title="Verified certifications."
            description="Structured learning across data analytics, Python, SQL, and Java foundations."
            className="mb-0"
          />

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack("left")}
              aria-label="Scroll certifications left"
              className="w-10 h-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] flex items-center justify-center hover:border-[var(--accent-violet)] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("right")}
              aria-label="Scroll certifications right"
              className="w-10 h-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] flex items-center justify-center hover:border-[var(--accent-violet)] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal draggable certificate gallery */}
      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 lg:px-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))] pb-5"
      >
        {certifications.map((cert, idx) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.05 }}
            whileHover={{ y: -5 }}
            onClick={() => setSelectedCert(cert)}
            className="group cursor-pointer w-[300px] sm:w-[340px] shrink-0 snap-start rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-7 flex flex-col justify-between transition-shadow hover:shadow-[var(--shadow-soft)] relative overflow-hidden"
          >
            <div
              className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#7954C7] via-[#C6A76B] to-[#7954C7] opacity-65 group-hover:opacity-100 transition-opacity"
              aria-hidden="true"
            />

            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="w-10 h-10 rounded-2xl bg-[#C6A76B]/18 text-[#9A7B3E] dark:text-[#D4B87E] flex items-center justify-center">
                  <BadgeCheck className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  <Calendar className="w-3 h-3" />
                  {cert.date}
                </span>
              </div>

              <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-violet)] transition-colors">
                {cert.title}
              </h3>

              {cert.issuer && (
                <p className="mt-2 font-display text-sm text-[var(--text-secondary)]">
                  {cert.issuer}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {cert.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--accent-violet)]">
                Preview Details
              </span>
              {cert.credentialUrl && (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-muted)]">
                  Credential <ExternalLink className="w-3 h-3" />
                </span>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Fullscreen Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            key="cert-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[85] bg-[#14101B]/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[2rem] border border-[#C6A76B]/45 bg-[var(--bg-primary)] p-7 sm:p-9 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-5 right-5 w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {selectedCert.imageUrl ? (
                <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-[var(--border-subtle)] mb-6">
                  <Image
                    src={selectedCert.imageUrl}
                    alt={selectedCert.title}
                    fill
                    sizes="(max-width: 640px) 92vw, 540px"
                    className="object-contain bg-[var(--bg-secondary)]"
                  />
                </div>
              ) : (
                <div className="mb-6 rounded-2xl border border-[#C6A76B]/35 bg-gradient-to-br from-[#FBF8F1] to-[#EFE5CD]/60 dark:from-[#262019] dark:to-[#1F1929] p-6 text-center">
                  <BadgeCheck className="w-10 h-10 text-[#C6A76B] mx-auto mb-3" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A6D33] dark:text-[#D4B87E]">
                    Verified Course Completion
                  </p>
                  <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                    Drop the original certificate scan in <code>public/images/</code> and link
                    it in <code>src/data/portfolio.ts</code>.
                  </p>
                </div>
              )}

              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                {selectedCert.title}
              </h3>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[var(--text-secondary)]">
                {selectedCert.issuer && <span>{selectedCert.issuer}</span>}
                {selectedCert.issuer && <span className="opacity-40">•</span>}
                <span className="font-mono text-xs">{selectedCert.date}</span>
              </div>

              {selectedCert.credentialUrl && (
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024] px-5 py-2.5 text-sm font-medium"
                >
                  View Credential
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
