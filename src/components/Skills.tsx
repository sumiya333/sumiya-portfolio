"use client";

import { Calculator, FileSpreadsheet, Laptop, MessageSquare } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const CATEGORY_ICONS = [Calculator, Laptop, FileSpreadsheet, MessageSquare];

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 bg-surface-secondary border-b border-surface-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="max-w-2xl mb-12 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
            Skills &amp; Expertise
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink-primary tracking-tight">
            Core Competencies
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary">
            A balanced foundation across accounting workflows, software platforms, spreadsheet organization, and client communication.
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO_CONFIG.skillCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
            return (
              <StaggerItem key={category.title}>
                <div className="h-full rounded-2xl bg-white border border-surface-border p-6 sm:p-7 shadow-[0_2px_12px_rgba(16,42,67,0.03)] hover:border-navy-200 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="flex items-start gap-3.5 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-navy-50 border border-navy-100 flex items-center justify-center text-navy-700 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-ink-primary">
                        {category.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg bg-surface-secondary border border-surface-border text-xs sm:text-sm font-medium text-ink-primary hover:border-navy-200 hover:bg-navy-50/50 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
