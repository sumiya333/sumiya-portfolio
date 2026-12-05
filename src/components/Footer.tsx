import { PORTFOLIO_CONFIG } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-white border-t border-surface-border py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-navy-700 text-white font-serif font-semibold text-xs flex items-center justify-center">
            {PORTFOLIO_CONFIG.initials}
          </span>
          <span>
            &copy; {new Date().getFullYear()} {PORTFOLIO_CONFIG.name}. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a href="#about" className="hover:text-navy-700 transition-colors">
            About
          </a>
          <a href="#experience" className="hover:text-navy-700 transition-colors">
            Experience
          </a>
          <a href="#skills" className="hover:text-navy-700 transition-colors">
            Skills
          </a>
          <a href="#contact" className="hover:text-navy-700 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
