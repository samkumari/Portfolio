import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  label: string;
  title?: string;
  className?: string;
}

export function SectionHeader({ index, label, title, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-8 sm:mb-10", className)}>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
        <span className="text-[var(--accent-soft)] mr-2">{index}</span>
        {label}
      </p>
      {title && (
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl tracking-[-0.02em] font-medium text-[var(--ink)]">
          {title}
        </h2>
      )}
    </div>
  );
}
