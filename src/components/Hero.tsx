"use client";

import { ArrowRight, Github, Linkedin, Mail, User } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-surface-primary pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-surface-border"
    >
      {/* Subtle decorative geometric accent */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -8, 0], rotate: [0, 1.5, 0] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-[-6rem] w-96 h-96 rounded-full bg-navy-50/70 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-50 border border-navy-100 text-navy-700 text-xs font-medium tracking-wide"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-navy-700" />
              Available for Remote Bookkeeping &amp; Accounting Support
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-ink-primary leading-[1.1]">
                {PORTFOLIO_CONFIG.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-navy-700">
                {PORTFOLIO_CONFIG.title}
              </p>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl"
            >
              {PORTFOLIO_CONFIG.heroIntro}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy-700 text-white text-sm font-medium hover:bg-navy-800 transition-all duration-200 shadow-sm hover:-translate-y-0.5"
              >
                View My Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-ink-primary border border-surface-border text-sm font-medium hover:border-navy-200 hover:bg-surface-secondary transition-all duration-200"
              >
                Let&apos;s Connect
              </a>
            </motion.div>

            {/* Social / Contact Icons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex items-center gap-3 pt-2"
            >
              <a
                href={PORTFOLIO_CONFIG.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl border border-surface-border text-ink-secondary hover:text-navy-700 hover:border-navy-200 hover:bg-surface-secondary transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl border border-surface-border text-ink-secondary hover:text-navy-700 hover:border-navy-200 hover:bg-surface-secondary transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PORTFOLIO_CONFIG.links.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-xl border border-surface-border text-ink-secondary hover:text-navy-700 hover:border-navy-200 hover:bg-surface-secondary transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <span className="text-xs text-ink-muted pl-1">
                {PORTFOLIO_CONFIG.location}
              </span>
            </motion.div>
          </div>

          {/* Editorial Profile Photo Placeholder Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px]">
              {/* Subtle floating decorative frame */}
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-3 rounded-3xl border border-navy-100 bg-navy-50/40 -z-10"
              />

              <div className="aspect-[4/5] w-full rounded-2xl bg-surface-secondary border border-surface-border overflow-hidden flex flex-col items-center justify-center p-8 text-center shadow-[0_8px_30px_rgba(16,42,67,0.06)]">
                {PORTFOLIO_CONFIG.profileImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={PORTFOLIO_CONFIG.profileImage}
                    alt={`${PORTFOLIO_CONFIG.name} portrait`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="space-y-4 flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full bg-white border border-navy-100 flex items-center justify-center shadow-sm">
                      <User className="w-10 h-10 text-navy-500 stroke-[1.5]" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-serif text-lg font-medium text-ink-primary">
                        {PORTFOLIO_CONFIG.name}
                      </p>
                      <p className="text-xs text-ink-muted">
                        Profile Photograph Placeholder
                      </p>
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white border border-surface-border text-[11px] font-medium text-ink-secondary">
                      Replace in src/data/portfolio.ts
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
