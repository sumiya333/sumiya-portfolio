"use client";

import { CheckCircle2 } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

const CORE_PILLARS = [
  "Accurate transaction categorization & general ledger upkeep",
  "Bank & credit card reconciliation with discrepancy resolution",
  "Clear, responsive written communication with clients",
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-surface-secondary border-b border-surface-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
              About Me
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink-primary tracking-tight leading-tight">
              Organized, accurate, and dependable financial support.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8 space-y-5">
            <div className="bg-white rounded-2xl border border-surface-border p-7 sm:p-9 space-y-4 shadow-[0_2px_12px_rgba(16,42,67,0.03)]">
              {PORTFOLIO_CONFIG.about.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base text-ink-secondary leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 mt-4 border-t border-surface-border grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {CORE_PILLARS.map((pillar) => (
                  <div key={pillar} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-navy-700 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-ink-primary leading-snug">
                      {pillar}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
