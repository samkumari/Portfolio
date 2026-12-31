"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { portfolioConfig, type CertificationItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function CertificationsSection() {
  const [selected, setSelected] = useState<CertificationItem | null>(null);
  const certifications: readonly CertificationItem[] = portfolioConfig.certifications;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="certifications"
      className="max-w-[1120px] mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-[var(--border)]"
    >
      <SectionHeader index="06" label="Certifications" title="Credentials" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert) => (
          <article
            key={cert.id}
            onClick={() => setSelected(cert)}
            className="group cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden flex flex-col transition-colors hover:border-[var(--border-strong)]"
          >
            {cert.imageUrl && (
              <div className="relative aspect-[16/11] w-full bg-white border-b border-[var(--border)] overflow-hidden">
                <Image
                  src={cert.imageUrl}
                  alt={cert.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 350px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            )}

            <div className="p-4 flex flex-col flex-1">
              <h3 className="font-medium text-[15px] leading-snug text-[var(--ink)]">
                {cert.title}
              </h3>

              <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
                {cert.issuer}
              </p>

              <div className="mt-auto pt-3 flex items-center justify-between gap-2 font-mono text-[10px] text-[var(--ink-muted)]">
                <span>{cert.date}</span>
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-0.5 text-[var(--ink)] hover:text-[var(--accent-soft)] transition-colors"
                  >
                    Verify <ArrowUpRight className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[var(--accent-gold)]">
                    {cert.title.includes("Structure") ? "Elite · 71%" : "Elite · 63%"}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-[var(--surface)] border border-[var(--border)] p-4 sm:p-5"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close certificate"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-md bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--ink)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {selected.imageUrl && (
              <div className="relative aspect-[16/11] w-full rounded-lg overflow-hidden bg-white border border-[var(--border)]">
                <Image
                  src={selected.imageUrl}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 760px"
                  className="object-contain p-1"
                />
              </div>
            )}

            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl font-medium text-[var(--ink)]">
                  {selected.title}
                </h3>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  {selected.issuer} · {selected.date}
                  {selected.credentialNote ? ` · ${selected.credentialNote}` : ""}
                </p>
              </div>
              {selected.credentialUrl && (
                <a
                  href={selected.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-md bg-[var(--ink)] text-[var(--bg)] px-4 py-2 text-xs font-medium"
                >
                  Verify credential <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
