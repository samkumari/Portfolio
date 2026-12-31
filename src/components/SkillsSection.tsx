import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="max-w-[1120px] mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-[var(--border)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
        <div className="md:col-span-4">
          <SectionHeader index="03" label="Skills" title="Toolkit" className="mb-0" />
        </div>

        <div className="md:col-span-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {portfolioConfig.skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
            >
              <h3 className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                {cat.title}
              </h3>
              <p className="sm:col-span-8 text-[15px] text-[var(--ink)] leading-relaxed">
                {cat.skills.map((s) => s.name).join(", ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
