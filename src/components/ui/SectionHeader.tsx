"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "light" | "gold";
  className?: string;
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mb-12 sm:mb-16",
        isCenter ? "text-center mx-auto max-w-3xl" : "max-w-3xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3 mb-4 font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase",
          tone === "light"
            ? "text-[#D9CFF0]"
            : tone === "gold"
            ? "text-[var(--accent-gold-deep)]"
            : "text-[var(--accent-violet)]"
        )}
      >
        <span className="font-semibold opacity-90">{number}</span>
        <span
          className={cn(
            "h-px w-8",
            tone === "light"
              ? "bg-[#D9CFF0]/40"
              : tone === "gold"
              ? "bg-[var(--accent-gold)]/60"
              : "bg-[var(--accent-violet)]/45"
          )}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>

      <h2
        className={cn(
          "font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] tracking-[-0.02em] font-medium",
          tone === "light" ? "text-[#F6F3FB]" : "text-[var(--text-primary)]"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-5 text-base sm:text-lg leading-relaxed max-w-2xl",
            isCenter && "mx-auto",
            tone === "light" ? "text-[#CBBFE0]" : "text-[var(--text-secondary)]"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
