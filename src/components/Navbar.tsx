"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SKMonogram } from "@/components/ui/SKMonogram";
import { useTheme } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = portfolioConfig.navItems.map((i) => i.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Subtle scroll progress bar at very top */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left bg-gradient-to-r from-[#7954C7] via-[#C6A76B] to-[#7954C7] z-[60]"
        aria-hidden="true"
      />

      <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
        <motion.nav
          aria-label="Primary Navigation"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "pointer-events-auto flex items-center justify-between gap-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border backdrop-blur-xl",
            scrolled
              ? "w-full max-w-[920px] rounded-full px-3 sm:px-4 py-2 bg-[var(--glass-bg)] border-[var(--glass-border)] shadow-[0_14px_40px_-14px_rgba(48,35,61,0.22)]"
              : "w-full max-w-[1280px] rounded-2xl px-4 sm:px-6 py-3 bg-[var(--glass-bg)] border-transparent shadow-none"
          )}
        >
          {/* Logo / Monogram */}
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 group shrink-0"
            aria-label="Sowmya Kumari Home"
          >
            <SKMonogram
              size={scrolled ? 32 : 36}
              strokeColor={theme === "dark" ? "#F2EEF8" : "#30233D"}
              accentColor={theme === "dark" ? "#D4B87E" : "#C6A76B"}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span
              className={cn(
                "font-serif font-medium tracking-tight text-[var(--text-primary)] transition-all duration-300 hidden sm:inline",
                scrolled ? "text-sm" : "text-base"
              )}
            >
              Sowmya<span className="text-[var(--accent-violet)]">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1">
            {portfolioConfig.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={cn(
                      "relative px-3 py-1.5 text-[13px] font-medium transition-colors rounded-full",
                      isActive
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--bg-lavender)] border border-[var(--border-subtle)] -z-10"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-violet)]/50 transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#D4B87E]" />
              ) : (
                <Moon className="w-4 h-4 text-[#30233D]" />
              )}
            </button>

            <a
              href={portfolioConfig.personal.resumeUrl}
              download={portfolioConfig.personal.resumeFilename}
              className={cn(
                "hidden sm:inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-300 bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024] hover:opacity-92",
                scrolled ? "px-3.5 py-1.5 text-xs" : "px-4 py-2 text-[13px]"
              )}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-primary)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Expandable Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#14101B]/45 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              key="mobile-menu-panel"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-20 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 shadow-2xl"
            >
              <ul className="flex flex-col gap-1">
                {portfolioConfig.navItems.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                    >
                      <a
                        href={item.href}
                        onClick={handleNavClick}
                        className={cn(
                          "flex items-center justify-between px-4 py-3 rounded-2xl text-base font-medium transition-colors",
                          isActive
                            ? "bg-[var(--bg-lavender)] text-[var(--text-primary)]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[11px] opacity-60">
                          0{idx + 1}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-4 pt-4 border-t border-[var(--border-subtle)]">
                <a
                  href={portfolioConfig.personal.resumeUrl}
                  download={portfolioConfig.personal.resumeFilename}
                  onClick={handleNavClick}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024]"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
