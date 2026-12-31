import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function LeadershipSection() {
  const { leadership, education } = portfolioConfig;

  return (
    <section
      id="journey"
      className="max-w-[1120px] mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-[var(--border)]"
    >
      <SectionHeader index="05" label="Journey" title="Leadership & Education" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
        {/* Leadership */}
        <div className="md:col-span-5 space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Leadership
          </p>
          <div className="pt-3 border-t border-[var(--border)] space-y-2.5">
            <p className="font-mono text-[11px] text-[var(--accent-soft)]">
              {leadership.period}
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-[var(--ink)]">
              {leadership.role}
            </h3>
            <p className="text-sm text-[var(--ink-muted)]">{leadership.organization}</p>
            <ul className="pt-2 space-y-1.5 text-sm text-[var(--ink-secondary)]">
              <li>— Conducting technical sessions</li>
              <li>— Mentoring students in Java &amp; OOP</li>
              <li>— Supporting peer learning &amp; collaboration</li>
            </ul>
          </div>
        </div>

        {/* Education */}
        <div className="md:col-span-7 space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Education
          </p>
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {education.map((item) => (
              <div
                key={item.id}
                className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-[var(--ink)]">
                    {item.institution}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    {item.degree}
                    {item.specialization ? ` — ${item.specialization}` : ""}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                    {item.period}
                    {item.graduationNote ? ` · ${item.graduationNote}` : ""}
                  </p>
                </div>
                <div className="shrink-0 sm:text-right font-mono text-sm text-[var(--ink)]">
                  {item.scoreValue}
                  <span className="block text-[10px] text-[var(--ink-muted)] uppercase">
                    {item.scoreLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
