import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-[1120px] mx-auto px-5 sm:px-8 py-14 sm:py-16 border-t border-[var(--border)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start">
        <div className="md:col-span-4">
          <SectionHeader index="01" label="About" className="mb-0" />
        </div>
        <div className="md:col-span-8">
          <p className="text-base sm:text-[1.08rem] leading-[1.72] text-[var(--ink-secondary)] max-w-[60ch]">
            I&apos;m a B.Tech student in Computer Science and Engineering (Data Science) at{" "}
            <span className="text-[var(--ink)]">Institute of Aeronautical Engineering</span>{" "}
            (expected May 2027). I focus on turning data, machine learning, and software
            fundamentals into working tools — and mentoring peers in Java and OOP through{" "}
            <span className="text-[var(--ink)]">e-DAM</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
