"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioConfig } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const words = portfolioConfig.philosophy.statement.split(" ");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".philosophy-word",
        { opacity: 0.16, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "center 45%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        ".philosophy-pillar",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".philosophy-pillars",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative py-28 sm:py-36 bg-[#30233D] dark:bg-[#100C16] text-[#E6E0F8] overflow-hidden border-t border-white/10"
    >
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#7954C7]/16 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-8 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C6A76B] mb-8">
          09 — Personal Philosophy
        </p>

        <h2 className="font-serif text-[clamp(2.2rem,5.4vw,4.5rem)] leading-[1.12] tracking-[-0.02em] font-medium text-[#F5F1FC]">
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="philosophy-word inline-block mr-[0.28em] will-change-transform"
            >
              {word === "build" || word === "beginning." ? (
                <span className="italic text-[#D8CEF5]">{word}</span>
              ) : (
                word
              )}
            </span>
          ))}
        </h2>

        <div className="philosophy-pillars mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-display text-sm sm:text-lg tracking-[0.12em] uppercase text-[#CBBFE0]">
          {portfolioConfig.philosophy.pillars.map((pillar) => (
            <span key={pillar} className="philosophy-pillar">
              {pillar}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
