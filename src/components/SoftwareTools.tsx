"use client";

import { PORTFOLIO_CONFIG, SoftwareItem } from "@/data/portfolio";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

function SoftwareLogo({ itemKey }: { itemKey: SoftwareItem["key"] }) {
  switch (itemKey) {
    case "quickbooks":
      return (
        <div className="w-11 h-11 rounded-xl bg-[#2CA01C]/10 border border-[#2CA01C]/20 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="#2CA01C" />
            <path
              d="M9.5 8.5a3.5 3.5 0 1 0 0 7h1v-2h-1a1.5 1.5 0 1 1 0-3h1v-2h-1zm5 0h-1v2h1a1.5 1.5 0 1 1 0 3h-1v2h1a3.5 3.5 0 1 0 0-7z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      );
    case "appfolio":
      return (
        <div className="w-11 h-11 rounded-xl bg-navy-50 border border-navy-100 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="4" fill="#1E3A5F" />
            <path
              d="M12 6.8L7.2 17h2.2l1-2.3h3.2l1 2.3h2.2L12 6.8zm-0.8 6L12 10.6l0.8 2.2h-1.6z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      );
    case "excel":
      return (
        <div className="w-11 h-11 rounded-xl bg-[#107C41]/10 border border-[#107C41]/20 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2.5" fill="#107C41" />
            <path
              d="M8.5 8.5L12 12l3.5-3.5M8.5 15.5L12 12l3.5 3.5"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "office":
      return (
        <div className="w-11 h-11 rounded-xl bg-[#D83B01]/10 border border-[#D83B01]/20 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
            <path
              d="M4 6.5L14 3l6 2v14l-6 2-10-3.5V6.5z"
              fill="#D83B01"
            />
            <path d="M14 5.5v13l-6-1.8V7.8l6-2.3z" fill="#FFFFFF" fillOpacity="0.9" />
          </svg>
        </div>
      );
  }
}

export function SoftwareTools() {
  return (
    <section className="py-20 sm:py-24 bg-surface-primary border-b border-surface-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="max-w-2xl mb-12 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
            Software &amp; Tools
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink-primary tracking-tight">
            Platforms I Work With
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary">
            Practical experience across cloud bookkeeping, property accounting, and spreadsheet reporting tools.
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PORTFOLIO_CONFIG.softwareTools.map((tool) => (
            <StaggerItem key={tool.name}>
              <div className="h-full rounded-2xl border border-surface-border bg-white p-6 hover:border-navy-200 hover:-translate-y-0.5 transition-all duration-200 shadow-[0_2px_10px_rgba(16,42,67,0.02)]">
                <SoftwareLogo itemKey={tool.key} />
                <div className="mt-4 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-700">
                    {tool.category}
                  </p>
                  <h3 className="text-base font-semibold text-ink-primary">
                    {tool.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
