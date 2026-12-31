import { portfolioConfig } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--ink-muted)] font-mono">
        <span>© {new Date().getFullYear()} {portfolioConfig.personal.fullName}</span>
        <div className="flex items-center gap-5">
          {portfolioConfig.socials.github && (
            <a
              href={portfolioConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors"
            >
              GitHub
            </a>
          )}
          <a
            href={portfolioConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--ink)] transition-colors"
          >
            LinkedIn
          </a>
          <a href="#home" className="hover:text-[var(--ink)] transition-colors">
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
