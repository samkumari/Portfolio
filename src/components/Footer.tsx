"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SKMonogram } from "@/components/ui/SKMonogram";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1C1425] dark:bg-[#08060B] text-[#CBBFE0] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <SKMonogram size={36} strokeColor="#F8F7F4" accentColor="#C6A76B" />
          <div className="text-left">
            <p className="font-serif text-base text-[#F8F7F4]">
              {portfolioConfig.personal.fullName}
            </p>
            <p className="text-xs text-[#A79AB9]">{portfolioConfig.footer.tagline}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={portfolioConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#C6A76B] hover:text-white transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          {portfolioConfig.socials.github && (
            <a
              href={portfolioConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#C6A76B] hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          <a
            href={`mailto:${portfolioConfig.socials.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#C6A76B] hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-[#E6E0F8] hover:border-[#C6A76B] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Top
          </button>
        </div>

        <p className="font-mono text-[11px] text-[#9A8DB0]">
          © {year} {portfolioConfig.personal.fullName}
        </p>
      </div>
    </footer>
  );
}
