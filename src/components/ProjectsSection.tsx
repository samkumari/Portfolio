"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  Cpu,
  ExternalLink,
  Gamepad2,
  Github,
  Leaf,
  Recycle,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { portfolioConfig, type ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

function ProjectArtwork({ project }: { project: ProjectItem }) {
  if (project.id === "recyclox") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#F4F7F3] via-[#E5EFE7] to-[#C9D8CB] dark:from-[#1B261F] dark:via-[#202F26] dark:to-[#17211B] flex items-center justify-center p-6">
        {/* Circular sustainability motion rings */}
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full max-w-[340px] max-h-[230px]"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="160"
            cy="120"
            r="92"
            stroke="#2E543D"
            strokeOpacity="0.18"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            className="animate-slow-orbit origin-[160px_120px]"
          />
          <circle
            cx="160"
            cy="120"
            r="68"
            stroke="#2E543D"
            strokeOpacity="0.28"
            strokeWidth="1.5"
            className="animate-slow-orbit-reverse origin-[160px_120px]"
          />
          <circle cx="160" cy="120" r="46" fill="#2E543D" fillOpacity="0.92" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <Recycle className="w-10 h-10 text-[#E5F2E7] mb-1" />
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#C9D8CB]">
            Circular Impact
          </span>
        </div>
        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#2E543D] text-[#F4F7F3] px-3 py-1 font-mono text-[10px] tracking-wider uppercase shadow-sm">
          <Trophy className="w-3 h-3 text-[#E5C989]" />
          <span>MSME 5.0 Winner</span>
        </div>
        <div className="absolute bottom-4 right-4 rounded-xl bg-white/80 dark:bg-[#141E18]/80 backdrop-blur-md px-3 py-2 border border-[#2E543D]/15 text-right">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#2E543D] dark:text-[#A9CBB2]">
            Team Grant
          </p>
          <p className="font-serif text-lg font-semibold text-[#1E3829] dark:text-[#E5F2E7] leading-tight">
            ₹15 Lakh
          </p>
        </div>
      </div>
    );
  }

  if (project.id === "lifeloop") {
    const nodes = [
      { label: "Goals", x: 14, y: 26 },
      { label: "AI Agent", x: 50, y: 18 },
      { label: "Plan", x: 84, y: 28 },
      { label: "Tasks", x: 20, y: 74 },
      { label: "Progress", x: 50, y: 80 },
      { label: "Adapt", x: 82, y: 72 },
    ];
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#F2EEFB] via-[#E6E0F8] to-[#D4C7F2] dark:from-[#261B38] dark:via-[#2D2043] dark:to-[#1C142B] p-6">
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="none" aria-hidden="true">
          <path d="M14 26 L50 18 L84 28 L82 72 L50 80 L20 74 Z" stroke="#7954C7" strokeOpacity="0.45" strokeWidth="0.8" fill="none" strokeDasharray="2 2" />
          <path d="M50 18 L50 80" stroke="#7954C7" strokeOpacity="0.3" strokeWidth="0.7" fill="none" />
        </svg>
        {nodes.map((node, i) => (
          <motion.div
            key={node.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.45 }}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 rounded-xl px-2.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-medium border shadow-sm whitespace-nowrap",
              i === 1
                ? "bg-[#30233D] text-[#F8F7F4] border-[#7954C7]"
                : "bg-white/90 dark:bg-[#1E162B]/90 text-[#30233D] dark:text-[#EAE4F5] border-[#7954C7]/25"
            )}
          >
            {node.label}
          </motion.div>
        ))}
        <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#30233D]/90 text-[#E6E0F8] px-3 py-1 font-mono text-[10px] uppercase tracking-wider">
          <Sparkles className="w-3 h-3 text-[#C6A76B]" />
          <span>Hackathon Prototype</span>
        </div>
      </div>
    );
  }

  if (project.id === "diabetes-predictor") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#F4F8FC] via-[#E6F0FA] to-[#D6E6F7] dark:from-[#15202D] dark:via-[#1B2B3D] dark:to-[#121A24] p-6 flex flex-col items-center justify-center">
        <div className="w-full max-w-[320px] flex items-center justify-between gap-2 relative z-10">
          {[
            { icon: Leaf, label: "User", sub: "Inputs" },
            { icon: Cloud, label: "Streamlit", sub: "Web UI" },
            { icon: Cpu, label: "ML Model", sub: "Scikit-learn" },
          ].map((step, i) => (
            <div key={step.label} className="flex items-center gap-1.5 flex-1">
              <div className="flex-1 rounded-2xl bg-white/90 dark:bg-[#101923]/90 border border-[#3B74B5]/25 px-2 py-3 text-center shadow-sm">
                <step.icon className="w-4 h-4 mx-auto mb-1 text-[#3B74B5] dark:text-[#7BB0E8]" />
                <p className="font-display text-xs font-semibold text-[#1E3A5F] dark:text-[#CFE2F7]">
                  {step.label}
                </p>
                <p className="font-mono text-[9px] text-[#4E6E92] dark:text-[#8FB0D4] mt-0.5">
                  {step.sub}
                </p>
              </div>
              {i < 2 && (
                <ArrowRight className="w-3.5 h-3.5 text-[#3B74B5] dark:text-[#7BB0E8] shrink-0" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#3B74B5]/30 bg-white/80 dark:bg-[#101923]/80 px-3.5 py-1.5 font-mono text-[10px] tracking-wider uppercase text-[#1E3A5F] dark:text-[#B9D6F5]">
          <Cloud className="w-3.5 h-3.5 text-[#3B74B5]" />
          <span>Docker • AWS EC2</span>
        </div>
      </div>
    );
  }

  // Java FunGames retro pixel-inspired card
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1D1B2A] p-6 flex flex-col items-center justify-center">
      {/* Subtle pixel grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(198,167,107,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(198,167,107,0.35) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-2xl border-2 border-[#C6A76B] bg-[#30233D] flex items-center justify-center shadow-[4px_4px_0px_#7954C7]">
          <Gamepad2 className="w-8 h-8 text-[#E6E0F8]" />
        </div>
        <p className="mt-4 font-mono text-xs tracking-[0.22em] uppercase text-[#C6A76B]">
          PRESS START // JAVA
        </p>
        <div className="mt-3 flex gap-2">
          {["SWING", "OOP", "EVENTS"].map((b) => (
            <span
              key={b}
              className="rounded border border-[#7954C7]/60 bg-[#7954C7]/20 px-2 py-0.5 font-mono text-[9px] text-[#E6E0F8]"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const scrollRail = (direction: "left" | "right") => {
    if (!railRef.current) return;
    const distance = Math.max(360, railRef.current.clientWidth * 0.72);
    railRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section id="work" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <SectionHeader
            number="02"
            eyebrow="Featured Projects"
            title="Ideas into impact."
            description="Selected projects spanning sustainability innovation, agentic AI prototypes, cloud-deployed machine learning, and object-oriented Java software."
            className="mb-0"
          />

          {/* Desktop horizontal carousel controls */}
          <div className="hidden lg:flex items-center gap-2 shrink-0 pb-1">
            <button
              type="button"
              onClick={() => scrollRail("left")}
              aria-label="Scroll projects left"
              className="w-11 h-11 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-violet)] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("right")}
              aria-label="Scroll projects right"
              className="w-11 h-11 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-violet)] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal cinematic showcase on desktop, stacked on mobile */}
      <div
        ref={railRef}
        className="flex flex-col lg:flex-row gap-6 lg:gap-7 lg:overflow-x-auto lg:snap-x lg:snap-mandatory px-5 sm:px-8 lg:px-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))] pb-6 [scrollbar-width:thin]"
      >
        {portfolioConfig.projects.map((project, idx) => (
          <motion.article
            key={project.id}
            id={`project-${project.id}`}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            onClick={() => setSelectedProject(project)}
            className={cn(
              "group cursor-pointer rounded-[2rem] border bg-[var(--bg-card)] overflow-hidden transition-shadow duration-300 hover:shadow-[var(--shadow-soft)] flex flex-col lg:shrink-0 lg:snap-start",
              project.isFlagship
                ? "lg:w-[580px] border-[#C9D8CB] dark:border-[#4B6A55]/55 ring-1 ring-[#C9D8CB]/60 dark:ring-[#4B6A55]/30"
                : "lg:w-[490px] border-[var(--border-subtle)]"
            )}
          >
            {/* Visual preview header */}
            <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b border-[var(--border-subtle)]">
              <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                <ProjectArtwork project={project} />
              </div>
            </div>

            {/* Editorial content */}
            <div className="p-6 sm:p-8 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--accent-violet)]">
                  Project {project.number} • {project.category}
                </span>
                {project.isFlagship && (
                  <span className="rounded-full bg-[#C6A76B]/20 text-[#9A7B3E] dark:text-[#D4B87E] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider shrink-0">
                    Flagship
                  </span>
                )}
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)] tracking-tight group-hover:text-[var(--accent-violet)] transition-colors">
                {project.title}
              </h3>

              <p className="mt-3 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                {project.shortDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-6 flex items-center justify-between border-t border-[var(--border-subtle)]">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-violet)] transition-colors">
                  View Case Study
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {project.statusLabel}
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Case Study Animated Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] bg-[#14101B]/65 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              key={selectedProject.id}
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-primary)] shadow-2xl"
            >
              {/* Sticky header visual */}
              <div className="relative h-56 sm:h-72 w-full border-b border-[var(--border-subtle)] bg-white overflow-hidden">
                {selectedProject.imageUrl ? (
                  <Image
                    src={selectedProject.imageUrl}
                    alt={`${selectedProject.title} official recognition`}
                    fill
                    sizes="(max-width: 768px) 95vw, 768px"
                    className="object-contain p-2"
                  />
                ) : (
                  <ProjectArtwork project={selectedProject} />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#30233D]/85 text-[#F8F7F4] flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-9 space-y-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-violet)]">
                      Case Study {selectedProject.number}
                    </span>
                    {selectedProject.featuredLabel && (
                      <span className="rounded-full bg-[#C6A76B]/20 text-[#9A7B3E] dark:text-[#D4B87E] px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                        {selectedProject.featuredLabel}
                      </span>
                    )}
                  </div>
                  <h3
                    id="case-study-title"
                    className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">
                    {selectedProject.overview}
                  </p>
                </div>

                {/* Problem / Solution Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-violet)] mb-2">
                      Problem Statement
                    </p>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {selectedProject.problemStatement}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-violet)] mb-2">
                      Proposed Solution
                    </p>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {selectedProject.proposedSolution}
                    </p>
                  </div>
                </div>

                {/* Optional workflow / architecture strip */}
                {selectedProject.workflowSteps && (
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-violet)] mb-3">
                      {selectedProject.isPrototype ? "Conceptual Workflow" : "System Architecture"}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {selectedProject.workflowSteps.map((step, i) => (
                        <div key={step} className="inline-flex items-center gap-2">
                          <span className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                            {step}
                          </span>
                          {i < (selectedProject.workflowSteps?.length ?? 0) - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
                          )}
                        </div>
                      ))}
                    </div>
                    {selectedProject.architectureNote && (
                      <p className="mt-3 font-mono text-[11px] text-[var(--text-muted)]">
                        {selectedProject.architectureNote}
                      </p>
                    )}
                  </div>
                )}

                {/* Key Features & Outcomes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">
                      Key Highlights & Features
                    </p>
                    <ul className="space-y-2.5">
                      {selectedProject.keyFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[var(--accent-violet)] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">
                      Verified Outcomes
                    </p>
                    <ul className="space-y-2.5">
                      {selectedProject.outcomes.map((out) => (
                        <li
                          key={out}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                        >
                          <Trophy className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Contribution */}
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-2">
                    My Contribution
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {selectedProject.myContribution}
                  </p>
                </div>

                {/* Stack & Links */}
                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[var(--bg-lavender)] px-3 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium hover:border-[var(--accent-violet)] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Repository
                      </a>
                    )}
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024] px-4 py-2 text-xs font-medium"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
