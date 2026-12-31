"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Code2, GraduationCap, Sparkles, Trophy, Users } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";

const statIcons = {
  cgpa: GraduationCap,
  "award-gpa": Award,
  problems: Code2,
  hackathon: Trophy,
  certs: Sparkles,
  leadership: Users,
} as Record<string, React.ComponentType<{ className?: string }>>;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[var(--bg-secondary)]/60 border-y border-[var(--border-subtle)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial left narrative */}
          <div className="lg:col-span-5">
            <SectionHeader
              number="01"
              eyebrow="Beyond the Resume"
              title={portfolioConfig.personal.aboutHeading}
              className="mb-8"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="text-base sm:text-lg text-[var(--text-secondary)] leading-[1.78]"
            >
              {portfolioConfig.personal.aboutDescription}
            </motion.p>

            {/* Optional authentic photograph or refined editorial quote card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mt-8"
            >
              {portfolioConfig.personal.aboutPhotoUrl ? (
                <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-[var(--border-subtle)] shadow-[var(--shadow-card)]">
                  <Image
                    src={portfolioConfig.personal.aboutPhotoUrl}
                    alt="Sowmya Kumari"
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-7 shadow-[var(--shadow-card)] relative overflow-hidden">
                  <div
                    className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#E6E0F8]/70 dark:bg-[#7954C7]/15 blur-xl"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-violet)] mb-3">
                    Core Lens
                  </p>
                  <p className="font-serif text-xl sm:text-2xl leading-snug text-[var(--text-primary)]">
                    &ldquo;Technology becomes valuable when it solves real problems.&rdquo;
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Data Science", "AI Engineering", "Mentorship", "Innovation"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[var(--bg-lavender)] px-3 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Animated Highlights Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {portfolioConfig.aboutHighlights.map((item, idx) => {
                const Icon = statIcons[item.id] ?? Sparkles;
                const isGold = item.accent === "gold";
                const isSage = item.accent === "sage";
                const isPlum = item.accent === "plum";

                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -4 }}
                    className={cn(
                      "group relative rounded-3xl p-6 sm:p-7 border transition-shadow duration-300 hover:shadow-[var(--shadow-soft)] overflow-hidden",
                      isGold
                        ? "bg-gradient-to-br from-[#FBF7EE] to-[#F3E9D2]/60 dark:from-[#261E19] dark:to-[#1F1929] border-[#C6A76B]/45"
                        : isPlum
                        ? "bg-[#30233D] dark:bg-[#241932] border-[#30233D] text-[#F8F7F4]"
                        : isSage
                        ? "bg-gradient-to-br from-[#F4F8F4] to-[#E6EFE7]/75 dark:from-[#1B2420] dark:to-[#1F1929] border-[#C9D8CB]/80 dark:border-[#4B6A55]/45"
                        : "bg-[var(--bg-card)] border-[var(--border-subtle)]"
                    )}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={cn(
                          "w-10 h-10 rounded-2xl flex items-center justify-center",
                          isGold
                            ? "bg-[#C6A76B]/20 text-[#9A7B3E] dark:text-[#D4B87E]"
                            : isPlum
                            ? "bg-white/10 text-[#E6E0F8]"
                            : isSage
                            ? "bg-[#C9D8CB]/60 dark:bg-[#4B6A55]/40 text-[#3B5F48] dark:text-[#A9CBB2]"
                            : "bg-[var(--bg-lavender)] text-[var(--accent-violet)]"
                        )}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[10px] tracking-[0.18em] uppercase",
                          isPlum ? "text-[#CBBFE0]" : "text-[var(--text-muted)]"
                        )}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <div
                      className={cn(
                        "font-serif text-3xl sm:text-4xl font-semibold tracking-tight leading-none",
                        isGold
                          ? "text-[#9A7B3E] dark:text-[#E4C98E]"
                          : isPlum
                          ? "text-[#F8F7F4]"
                          : "text-[var(--text-primary)]"
                      )}
                    >
                      {"isStatic" in item && item.isStatic ? (
                        item.staticText
                      ) : (
                        <AnimatedCounter
                          value={item.value}
                          decimals={"decimals" in item ? item.decimals : 0}
                          prefix={"prefix" in item ? item.prefix : ""}
                          suffix={item.suffix}
                        />
                      )}
                    </div>

                    <h3
                      className={cn(
                        "mt-3 font-display text-base font-medium",
                        isPlum ? "text-[#F0EBF8]" : "text-[var(--text-primary)]"
                      )}
                    >
                      {item.label}
                    </h3>
                    <p
                      className={cn(
                        "mt-1 text-xs sm:text-[13px]",
                        isPlum ? "text-[#CBBFE0]" : "text-[var(--text-muted)]"
                      )}
                    >
                      {item.sublabel}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
