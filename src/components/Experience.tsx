"use client";

import { Briefcase, Calendar, MapPin } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 bg-surface-primary border-b border-surface-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="max-w-2xl mb-12 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
            Professional Experience
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink-primary tracking-tight">
            Practical Bookkeeping &amp; Accounting Operations
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary">
            Hands-on support across daily transaction management, reconciliations, reporting, and client correspondence.
          </p>
        </Reveal>

        <div className="space-y-8">
          {PORTFOLIO_CONFIG.experiences.map((exp, idx) => (
            <Reveal key={idx} delay={0.08}>
              <article className="relative rounded-2xl border border-surface-border bg-white p-6 sm:p-9 shadow-[0_2px_16px_rgba(16,42,67,0.03)] hover:border-navy-200 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-surface-border">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-navy-700">
                      <Briefcase className="w-4 h-4" />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        {exp.employmentType || "Professional Role"}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-ink-primary tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-ink-secondary">
                      {exp.employer}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 text-xs sm:text-sm text-ink-muted shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-secondary border border-surface-border text-ink-secondary font-medium">
                      <Calendar className="w-3.5 h-3.5 text-navy-700" />
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1.5 px-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-4">
                    Key Responsibilities
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-navy-700 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
