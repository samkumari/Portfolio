"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

const LINKS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActiveId(hit.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.3] }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-200",
        scrolled
          ? "bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--border)]"
          : "bg-[var(--bg)] border-b border-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="max-w-[1120px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6"
      >
        <a
          href="#home"
          className="font-serif text-lg font-medium tracking-tight text-[var(--ink)] hover:opacity-75 transition-opacity shrink-0"
        >
          Sowmya Kumari
        </a>

        <ul className="hidden md:flex items-center gap-7 text-[13px]">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className={cn(
                  "transition-colors",
                  activeId === link.id
                    ? "text-[var(--ink)] font-medium underline underline-offset-8 decoration-[var(--accent-soft)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={portfolioConfig.personal.resumeUrl}
            download={portfolioConfig.personal.resumeFilename}
            className="hidden sm:inline-flex items-center text-[13px] font-medium text-[var(--ink)] border border-[var(--border-strong)] rounded-md px-3.5 py-1.5 hover:bg-[var(--surface-muted)] transition-colors"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="w-8 h-8 rounded-md flex items-center justify-center border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden w-8 h-8 rounded-md flex items-center justify-center border border-[var(--border)] text-[var(--ink)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg)] px-5 py-4">
          <ul className="flex flex-col divide-y divide-[var(--border)]">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href={portfolioConfig.personal.resumeUrl}
                download={portfolioConfig.personal.resumeFilename}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center w-full rounded-md bg-[var(--ink)] text-[var(--bg)] py-2.5 text-sm font-medium"
              >
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
