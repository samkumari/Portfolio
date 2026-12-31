"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  Cloud,
  Code2,
  Database,
  Layout,
  Network,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioConfig, type SkillNode } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  programming: Code2,
  "data-science": BarChart3,
  "ai-automation": Bot,
  frontend: Layout,
  "cloud-devops": Cloud,
  databases: Database,
};

export function SkillsSection() {
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

  const allSkills = useMemo(() => {
    const map = new Map<string, SkillNode>();
    portfolioConfig.skillCategories.forEach((cat) =>
      cat.skills.forEach((s) => map.set(s.id, s))
    );
    return map;
  }, []);

  const selectedSkill = selectedSkillId ? allSkills.get(selectedSkillId) ?? null : null;

  const relatedSet = useMemo(() => {
    if (!selectedSkill) return new Set<string>();
    return new Set([selectedSkill.id, ...selectedSkill.relatedIds]);
  }, [selectedSkill]);

  const linkedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return portfolioConfig.projects.filter((p) => selectedSkill.projectIds.includes(p.id));
  }, [selectedSkill]);

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 bg-[var(--bg-secondary)]/55 border-y border-[var(--border-subtle)]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeader
            number="03"
            eyebrow="My Digital Toolkit"
            title="Tools I think & build with."
            description="Select any technology to highlight connected tools across the stack and see where it appears in my portfolio."
            className="mb-0"
          />

          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-mono text-[var(--text-secondary)] w-fit">
            <Network className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
            <span>Interactive Constellation</span>
          </div>
        </div>

        {/* Active selection inspector bar */}
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 rounded-2xl border border-[var(--accent-violet)]/35 bg-[var(--bg-card)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[var(--shadow-card)]"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[var(--accent-violet)]" />
                <span className="font-display font-semibold text-base text-[var(--text-primary)]">
                  {selectedSkill.name}
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  • Connected to {selectedSkill.relatedIds.length} tools
                </span>
              </div>
              <p className="text-sm text-[var(--text-secondary)]">{selectedSkill.note}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {linkedProjects.map((proj) => (
                <a
                  key={proj.id}
                  href={`#project-${proj.id}`}
                  className="rounded-full bg-[var(--bg-lavender)] border border-[var(--border-subtle)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--accent-violet)] transition-colors"
                >
                  Project: {proj.title}
                </a>
              ))}
              <button
                type="button"
                onClick={() => setSelectedSkillId(null)}
                aria-label="Clear skill highlight"
                className="w-8 h-8 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Interactive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {portfolioConfig.skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            const spanClass =
              idx === 0
                ? "lg:col-span-5"
                : idx === 1
                ? "lg:col-span-7"
                : idx === 2
                ? "lg:col-span-4"
                : idx === 3
                ? "lg:col-span-4"
                : idx === 4
                ? "lg:col-span-4"
                : "lg:col-span-12";

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className={cn(
                  "rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-7 transition-shadow hover:shadow-[var(--shadow-card)]",
                  spanClass
                )}
              >
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[var(--text-muted)] mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0",
                      category.accent === "sage"
                        ? "bg-[#C9D8CB]/55 dark:bg-[#4B6A55]/35 text-[#3B5F48] dark:text-[#A9CBB2]"
                        : category.accent === "gold"
                        ? "bg-[#C6A76B]/20 text-[#9A7B3E] dark:text-[#D4B87E]"
                        : category.accent === "plum"
                        ? "bg-[#30233D] text-[#E6E0F8]"
                        : "bg-[var(--bg-lavender)] text-[var(--accent-violet)]"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => {
                    const isSelected = selectedSkillId === skill.id;
                    const isRelated = selectedSkillId !== null && relatedSet.has(skill.id);
                    const isDimmed = selectedSkillId !== null && !relatedSet.has(skill.id);

                    return (
                      <motion.button
                        key={skill.id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() =>
                          setSelectedSkillId((prev) => (prev === skill.id ? null : skill.id))
                        }
                        className={cn(
                          "inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-medium transition-all cursor-pointer",
                          isSelected
                            ? "bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024] border-[#7954C7] shadow-md"
                            : isRelated
                            ? "bg-[var(--bg-lavender)] border-[var(--accent-violet)] text-[var(--text-primary)]"
                            : isDimmed
                            ? "bg-[var(--bg-secondary)]/50 border-[var(--border-subtle)] text-[var(--text-muted)] opacity-45"
                            : "bg-[var(--bg-secondary)]/75 border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-violet)]/55 hover:bg-[var(--bg-lavender)]/60"
                        )}
                      >
                        <span
                          className={cn(
                            "w-2 h-2 rounded-full",
                            isSelected
                              ? "bg-[#C6A76B]"
                              : isRelated
                              ? "bg-[var(--accent-violet)]"
                              : "bg-[var(--text-muted)]/40"
                          )}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
