"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  Award,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Trophy,
} from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SKMonogram } from "@/components/ui/SKMonogram";

export function HeroSection() {
  const [identityIndex, setIdentityIndex] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const layerOneX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const layerOneY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const layerTwoX = useTransform(smoothX, [-1, 1], [14, -14]);
  const layerTwoY = useTransform(smoothY, [-1, 1], [10, -10]);
  const glowX = useTransform(smoothX, [-1, 1], [-40, 40]);
  const glowY = useTransform(smoothY, [-1, 1], [-30, 30]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIdentityIndex((prev) => (prev + 1) % portfolioConfig.personal.identities.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden editorial-grid"
    >
      {/* Subtle cursor-responsive atmospheric backdrop */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] rounded-full bg-[#E6E0F8]/85 dark:bg-[#7954C7]/20 blur-[110px]"
        aria-hidden="true"
      />
      <motion.div
        style={{ x: layerTwoX, y: layerTwoY }}
        className="pointer-events-none absolute bottom-[-8%] left-[-6%] w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full bg-[#C9D8CB]/45 dark:bg-[#4B6A55]/16 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT EDITORIAL CONTENT */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] backdrop-blur-md px-4 py-1.5 mb-7 shadow-[var(--shadow-card)]"
            >
              <span className="w-2 h-2 rounded-full bg-[#7954C7] animate-pulse" aria-hidden="true" />
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[var(--text-secondary)]">
                {portfolioConfig.personal.introLabel}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(3rem,6.6vw,5.8rem)] leading-[0.99] tracking-[-0.03em] text-[var(--text-primary)] font-medium"
            >
              I like making{" "}
              <span className="italic text-[var(--accent-violet)] relative inline-block">
                ideas
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#C6A76B]"
                  viewBox="0 0 180 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M3 10.5C50 3.5 128 2.5 177 9"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </span>{" "}
              work.
            </motion.h1>

            {/* Rotating Professional Identity */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="mt-7 flex items-center gap-3 min-h-[34px]"
            >
              <Sparkles className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
              <div className="relative h-8 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={portfolioConfig.personal.identities[identityIndex]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-lg sm:text-xl font-medium text-[var(--accent-violet)] whitespace-nowrap"
                  >
                    {portfolioConfig.personal.identities[identityIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-5 text-base sm:text-lg lg:text-[1.15rem] text-[var(--text-secondary)] leading-relaxed max-w-xl"
            >
              {portfolioConfig.personal.supportingDescription}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024] px-7 py-3.5 text-sm font-medium tracking-wide shadow-[0_14px_32px_-12px_rgba(48,35,61,0.45)] hover:bg-[#423055] dark:hover:bg-white transition-colors"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={portfolioConfig.personal.resumeUrl}
                  download={portfolioConfig.personal.resumeFilename}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] backdrop-blur-md text-[var(--text-primary)] px-6 py-3.5 text-sm font-medium hover:border-[var(--accent-violet)] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.48 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href={portfolioConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-violet)]/60 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#7954C7]" />
                <span>LinkedIn</span>
              </a>

              {portfolioConfig.socials.github ? (
                <a
                  href={portfolioConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-violet)]/60 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  title="GitHub profile link can be configured in src/data/portfolio.ts"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider border border-dashed border-[var(--border-strong)] bg-[var(--bg-card-elevated)]/60 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub (Add URL)</span>
                </a>
              )}

              <a
                href={`mailto:${portfolioConfig.socials.email}`}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-violet)]/60 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--accent-gold-deep)]" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT EDITORIAL PORTRAIT COMPOSITION */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[390px] sm:max-w-[430px] aspect-[4/5]"
            >
              {/* Abstract lavender backdrop plate */}
              <motion.div
                style={{ x: layerTwoX, y: layerTwoY }}
                className="absolute -inset-4 sm:-inset-5 rounded-[2.6rem] bg-gradient-to-br from-[#E6E0F8] via-[#F2EEF9] to-[#C9D8CB]/65 dark:from-[#2C213D] dark:via-[#221A30] dark:to-[#243229] -rotate-3 border border-[var(--border-subtle)]"
                aria-hidden="true"
              />

              {/* Subtle orbital geometric ring */}
              <div
                className="pointer-events-none absolute -top-9 -right-9 w-36 h-36 rounded-full border border-dashed border-[#C6A76B]/55 animate-slow-orbit"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-8 -left-8 w-28 h-28 rounded-full border border-[#7954C7]/35 animate-slow-orbit-reverse"
                aria-hidden="true"
              />

              {/* Main Portrait Frame */}
              <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden border border-[var(--border-subtle)] bg-[#30233D] shadow-[var(--shadow-soft)]">
                {portfolioConfig.personal.portraitUrl ? (
                  <>
                    <Image
                      src={portfolioConfig.personal.portraitUrl}
                      alt={`${portfolioConfig.personal.fullName} portrait`}
                      fill
                      priority
                      sizes="(max-width: 768px) 92vw, 430px"
                      className="object-cover object-[50%_18%] scale-[1.03]"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#30233D]/60 via-[#30233D]/15 to-transparent"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/15 rounded-[2.2rem]"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  /* Editorial Signature Composition when portrait photo is not yet supplied */
                  <div className="relative w-full h-full flex flex-col justify-between p-7 sm:p-9 bg-gradient-to-br from-[#30233D] via-[#3A2B4C] to-[#23182E] text-[#F8F7F4]">
                    {/* Abstract geometric art */}
                    <svg
                      className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
                      viewBox="0 0 400 500"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="290" cy="110" r="140" stroke="#E6E0F8" strokeWidth="1" />
                      <circle cx="110" cy="390" r="170" stroke="#C6A76B" strokeWidth="0.9" />
                      <path d="M40 310 Q200 180 360 280" stroke="#C9D8CB" strokeWidth="1" />
                      <path d="M20 180 Q190 290 380 150" stroke="#E6E0F8" strokeOpacity="0.6" strokeWidth="0.8" />
                    </svg>

                    <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] uppercase text-[#D8CEF0]">
                      <span>Portfolio Vol. 01</span>
                      <span className="text-[#C6A76B]">2026</span>
                    </div>

                    <motion.div
                      style={{ x: layerOneX, y: layerOneY }}
                      className="relative z-10 my-auto flex flex-col items-center text-center"
                    >
                      <div className="relative p-6 rounded-3xl border border-[#C6A76B]/30 bg-white/[0.04] backdrop-blur-sm">
                        <SKMonogram
                          size={104}
                          strokeColor="#F8F7F4"
                          accentColor="#C6A76B"
                        />
                      </div>
                      <p className="mt-6 font-serif text-3xl sm:text-[2.1rem] tracking-tight text-[#F8F7F4]">
                        Sowmya Kumari
                      </p>
                      <p className="mt-2 font-mono text-[11px] tracking-[0.22em] uppercase text-[#CBBFE0]">
                        CSE • Data Science • AI
                      </p>
                    </motion.div>

                    <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10 text-[11px] font-mono text-[#CBBFE0]">
                      <span>IARE, Hyderabad</span>
                      <span>Class of 2027</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating Editorial Credential Cards */}
              <motion.div
                style={{ x: layerOneX, y: layerOneY }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="hidden sm:flex absolute -left-10 bottom-12 items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] backdrop-blur-xl px-4 py-3 shadow-[var(--shadow-card)]"
              >
                <div className="w-9 h-9 rounded-xl bg-[#C6A76B]/20 flex items-center justify-center text-[#9A7B3E] dark:text-[#D4B87E]">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display text-xs font-semibold text-[var(--text-primary)] leading-tight">
                    MSME 5.0 Winner
                  </p>
                  <p className="font-mono text-[10px] text-[var(--text-muted)]">
                    RecycloX • Team Grant
                  </p>
                </div>
              </motion.div>

              <motion.div
                style={{ x: layerTwoX, y: layerTwoY }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.65 }}
                className="hidden sm:flex absolute -right-6 top-10 items-center gap-2.5 rounded-2xl border border-[#C6A76B]/40 bg-[var(--bg-card-elevated)] backdrop-blur-xl px-3.5 py-2.5 shadow-[var(--shadow-card)]"
              >
                <Award className="w-4 h-4 text-[#C6A76B]" />
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[var(--accent-gold-deep)] leading-tight">
                    9.6 GPA Award
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)]">
                    Academic Excellence
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-14 lg:mt-10 inline-flex items-center gap-3 text-[11px] font-mono tracking-[0.22em] uppercase text-[var(--text-muted)] hover:text-[var(--accent-violet)] transition-colors"
        >
          <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-[var(--border-strong)] p-1">
            <motion.span
              animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-violet)]"
            />
          </span>
          <span>Scroll to explore</span>
        </motion.a>
      </div>
    </section>
  );
}
