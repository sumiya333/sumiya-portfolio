"use client";

import { GraduationCap, Globe2, MapPin, Calendar } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

export function EducationLanguages() {
  return (
    <section id="education" className="py-20 sm:py-24 bg-surface-primary border-b border-surface-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Education Column */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
                Education
              </p>
              <h2 className="font-serif text-3xl font-medium text-ink-primary tracking-tight">
                Academic Background
              </h2>
            </Reveal>

            <StaggerContainer className="space-y-4">
              {PORTFOLIO_CONFIG.education.map((edu) => (
                <StaggerItem key={edu.institution}>
                  <div className="rounded-2xl border border-surface-border bg-white p-6 hover:border-navy-200 transition-colors shadow-[0_2px_10px_rgba(16,42,67,0.02)]">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-navy-50 border border-navy-100 flex items-center justify-center text-navy-700 shrink-0 mt-0.5">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <h3 className="text-base sm:text-lg font-semibold text-ink-primary">
                          {edu.institution}
                        </h3>
                        <p className="text-sm font-medium text-navy-700">
                          {edu.degree}
                          {edu.major ? ` — Major in ${edu.major}` : ""}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted pt-1">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            {edu.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {edu.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Languages Column */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
                Languages
              </p>
              <h2 className="font-serif text-3xl font-medium text-ink-primary tracking-tight">
                Communication
              </h2>
            </Reveal>

            <StaggerContainer className="space-y-4">
              {PORTFOLIO_CONFIG.languages.map((lang) => (
                <StaggerItem key={lang.language}>
                  <div className="rounded-2xl border border-surface-border bg-surface-secondary p-6 hover:border-navy-200 transition-colors">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        <Globe2 className="w-4 h-4 text-navy-700" />
                        <h3 className="text-base font-semibold text-ink-primary">
                          {lang.language}
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white border border-navy-100 text-xs font-semibold text-navy-700">
                        {lang.proficiency}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {lang.note}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
