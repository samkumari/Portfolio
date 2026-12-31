"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ExternalLink, Github, X } from "lucide-react";
import { portfolioConfig, type ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

function ProjectThumbnail({ project }: { project: ProjectItem }) {
  if (project.imageUrl) {
    return (
      <div className="relative aspect-[16/9] w-full bg-white border-b border-[var(--border)] overflow-hidden">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 520px"
          className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full bg-[var(--surface-muted)] border-b border-[var(--border)] flex flex-col items-center justify-center px-6 text-center">
      {project.workflowSteps ? (
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          {project.workflowSteps.slice(0, 4).map((step, i, arr) => (
            <span key={step} className="inline-flex items-center gap-2">
              <span className="border border-[var(--border-strong)] bg-[var(--surface)] rounded px-2 py-1 text-[var(--ink)]">
                {step}
              </span>
              {i < arr.length - 1 && (
                <ArrowRight className="w-3 h-3 text-[var(--ink-muted)] shrink-0" />
              )}
            </span>
          ))}
        </div>
      ) : (
        <div className="font-mono text-xs tracking-wide text-[var(--ink-muted)]">
          {project.techStack.slice(0, 3).join(" · ")}
        </div>
      )}
      {project.architectureNote && (
        <p className="mt-3 font-mono text-[10px] text-[var(--ink-muted)]">
          {project.architectureNote}
        </p>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section
      id="work"
      className="max-w-[1120px] mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-[var(--border)]"
    >
      <SectionHeader index="02" label="Selected Work" title="Projects" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {portfolioConfig.projects.map((project) => (
          <article
            key={project.id}
            id={`project-${project.id}`}
            onClick={() => setSelected(project)}
            className={cn(
              "group cursor-pointer rounded-xl border bg-[var(--surface)] overflow-hidden flex flex-col transition-colors hover:border-[var(--border-strong)]",
              project.isFlagship ? "border-[var(--accent-gold)]/55" : "border-[var(--border)]"
            )}
          >
            <ProjectThumbnail project={project} />

            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-2xl font-medium text-[var(--ink)] group-hover:text-[var(--accent-soft)] transition-colors">
                  {project.title}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)] shrink-0">
                  {project.isFlagship
                    ? "MSME 5.0 Winner"
                    : project.isPrototype
                    ? "Prototype"
                    : project.number}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.id === "recyclox"
                  ? "Waste management innovation sanctioned a ₹15 lakh team grant under MSME Idea Hackathon 5.0."
                  : project.id === "lifeloop"
                  ? "Hackathon prototype for LLM-assisted goal planning, habits, and adaptive task scheduling."
                  : project.id === "diabetes-predictor"
                  ? "Python & Streamlit ML web app containerized with Docker and deployed on AWS EC2."
                  : "Interactive Java Swing and Applet mini-games exploring OOP and event-driven UI."}
              </p>

              <p className="mt-4 font-mono text-[11px] text-[var(--ink-muted)]">
                {project.techStack.join(" · ")}
              </p>

              <div className="mt-auto pt-5 flex items-center justify-between text-[13px] font-medium text-[var(--ink)]">
                <span className="inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                  Read notes <ArrowRight className="w-3.5 h-3.5" />
                </span>
                {project.statusLabel && (
                  <span className="font-mono text-[10px] font-normal text-[var(--ink-muted)]">
                    {project.category}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Crisp minimal case study modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[80] bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-md border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {selected.imageUrl && (
              <div className="relative aspect-[16/9] w-full bg-white border-b border-[var(--border)]">
                <Image
                  src={selected.imageUrl}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 672px"
                  className="object-contain p-2"
                />
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  {selected.category}
                  {selected.featuredLabel ? ` · ${selected.featuredLabel}` : ""}
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-medium text-[var(--ink)]">
                  {selected.title}
                </h3>
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {selected.overview}
              </p>

              {selected.workflowSteps && (
                <div className="border-t border-[var(--border)] pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-2">
                    {selected.isPrototype ? "Flow" : "Architecture"}
                  </p>
                  <p className="font-mono text-xs text-[var(--ink)]">
                    {selected.workflowSteps.join("  →  ")}
                  </p>
                  {selected.architectureNote && (
                    <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                      {selected.architectureNote}
                    </p>
                  )}
                </div>
              )}

              <div className="border-t border-[var(--border)] pt-4 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-2">
                    Highlights
                  </p>
                  <ul className="space-y-1.5 text-[var(--ink-secondary)]">
                    {selected.keyFeatures.map((f) => (
                      <li key={f}>— {f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-2">
                    Outcomes
                  </p>
                  <ul className="space-y-1.5 text-[var(--ink-secondary)]">
                    {selected.outcomes.map((o) => (
                      <li key={o}>— {o}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[var(--border)] pt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {selected.techStack.join(" · ")}
                </p>
                <div className="flex gap-2">
                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium"
                    >
                      <Github className="w-3.5 h-3.5" /> Code
                    </a>
                  )}
                  {selected.liveDemoUrl && (
                    <a
                      href={selected.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--ink)] text-[var(--bg)] px-3 py-1.5 text-xs font-medium"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
