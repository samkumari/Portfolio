"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function EducationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeader
          number="06"
          eyebrow="My Learning Journey"
          title="Education built on consistency."
          description="Academic milestones across engineering, sciences, and foundational schooling."
        />

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Static rail */}
          <div
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-[var(--border-subtle)]"
            aria-hidden="true"
          />
          {/* Scroll-animated connecting line */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] origin-top bg-gradient-to-b from-[#7954C7] via-[#C6A76B] to-[#7954C7]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {portfolioConfig.education.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className="relative rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-[var(--shadow-card)] hover:border-[var(--accent-violet)]/40 transition-colors"
              >
                {/* Node dot */}
                <div
                  className="absolute -left-[33px] sm:-left-[45px] top-8 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[var(--bg-primary)] border-2 border-[var(--accent-violet)] flex items-center justify-center shadow-sm"
                  aria-hidden="true"
                >
                  <GraduationCap className="w-3 h-3 sm:w-4 sm:h-4 text-[var(--accent-violet)]" />
                </div>

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-violet)]">
                      {item.period}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-[var(--text-primary)]">
                      {item.institution}
                    </h3>
                    <p className="font-display text-base font-medium text-[var(--text-secondary)]">
                      {item.degree}
                      {item.specialization ? ` — ${item.specialization}` : ""}
                    </p>
                    {item.graduationNote && (
                      <p className="text-xs font-mono text-[var(--text-muted)] pt-1">
                        {item.graduationNote}
                      </p>
                    )}
                  </div>

                  <div className="shrink-0 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] px-5 py-3 text-left md:text-right">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {item.scoreLabel}
                    </p>
                    <p className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] leading-tight mt-0.5">
                      {item.scoreValue}
                    </p>
                  </div>
                </div>

                {item.highlight && (
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C6A76B]/18 border border-[#C6A76B]/45 px-4 py-1.5 text-xs font-medium text-[#8A6D33] dark:text-[#E4C98E]">
                    <Award className="w-3.5 h-3.5" />
                    <span>{item.highlight}</span>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
