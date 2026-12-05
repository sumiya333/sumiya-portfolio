"use client";

import { useState } from "react";
import {
  BookOpen,
  FileBarChart2,
  Scale,
  Receipt,
  TableProperties,
  MailCheck,
  Eye,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const SERVICE_ICONS: Record<string, typeof BookOpen> = {
  bookkeeping: BookOpen,
  statements: FileBarChart2,
  reconciliation: Scale,
  "ap-ar": Receipt,
  excel: TableProperties,
  communication: MailCheck,
};

type DemoTab = "income" | "reconciliation";

export function PortfolioServices() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<DemoTab>("income");
  const prefersReducedMotion = useReducedMotion();

  const openDemo = (id: string) => {
    setActiveTab(id === "reconciliation" ? "reconciliation" : "income");
    setDemoOpen(true);
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-24 bg-surface-secondary border-b border-surface-border"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <Reveal className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
              What I Do
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink-primary tracking-tight">
              Bookkeeping &amp; Accounting Capabilities
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary">
              Structured, reliable support designed to keep day-to-day financial records clean, reconciled, and ready for decision-making.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <button
              type="button"
              onClick={() => openDemo("income")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-surface-border text-sm font-medium text-navy-700 hover:border-navy-200 hover:bg-navy-50/40 transition-colors shadow-sm"
            >
              <Eye className="w-4 h-4" />
              View Sample Reports (Demo)
            </button>
          </Reveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_CONFIG.serviceCapabilities.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || BookOpen;
            return (
              <StaggerItem key={service.id}>
                <article className="h-full flex flex-col justify-between rounded-2xl bg-white border border-surface-border p-6 sm:p-7 hover:border-navy-200 hover:-translate-y-0.5 transition-all duration-200 shadow-[0_2px_12px_rgba(16,42,67,0.03)]">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-navy-50 border border-navy-100 flex items-center justify-center text-navy-700 mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink-primary mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                      {service.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-surface-border space-y-3">
                    <ul className="space-y-1.5">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-xs text-ink-muted"
                        >
                          <span className="w-1 h-1 rounded-full bg-navy-700 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {service.hasDemo && (
                      <button
                        type="button"
                        onClick={() => openDemo(service.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-700 hover:text-navy-800 pt-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Inspect Fictional Sample
                      </button>
                    )}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>

      {/* Fictional Sample Report Modal */}
      <AnimatePresence>
        {demoOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink-primary/40 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-2xl rounded-2xl bg-white border border-surface-border shadow-xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-surface-border bg-surface-secondary">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-navy-50 border border-navy-100 text-[11px] font-semibold text-navy-700 mb-1">
                    Demonstration Only — Fictional Data
                  </span>
                  <h3 id="demo-modal-title" className="text-base font-semibold text-ink-primary">
                    Sample Financial Report Format
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDemoOpen(false)}
                  aria-label="Close sample report modal"
                  className="p-2 rounded-xl text-ink-secondary hover:bg-white hover:text-ink-primary transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 pt-4 flex gap-2 border-b border-surface-border">
                <button
                  type="button"
                  onClick={() => setActiveTab("income")}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "income"
                      ? "border-navy-700 text-navy-700"
                      : "border-transparent text-ink-muted hover:text-ink-primary"
                  }`}
                >
                  Sample Income Statement
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("reconciliation")}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "reconciliation"
                      ? "border-navy-700 text-navy-700"
                      : "border-transparent text-ink-muted hover:text-ink-primary"
                  }`}
                >
                  Sample Bank Reconciliation
                </button>
              </div>

              <div className="p-6 max-h-[65vh] overflow-y-auto">
                {activeTab === "income" ? (
                  <div className="space-y-4">
                    <div className="text-xs text-ink-muted">
                      <strong className="text-ink-primary">Northbridge Consulting LLC (Fictional Example)</strong> — Monthly Income Statement (Sample Format)
                    </div>
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-surface-border text-left text-xs uppercase tracking-wider text-ink-muted">
                          <th className="py-2">Account Category</th>
                          <th className="py-2 text-right">Amount (USD)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-surface-border text-ink-secondary">
                        <tr>
                          <td className="py-2.5 font-medium text-ink-primary">Service Revenue</td>
                          <td className="py-2.5 text-right tabular-nums">$24,500.00</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 pl-4">Software &amp; Subscriptions</td>
                          <td className="py-2.5 text-right tabular-nums">$1,420.00</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 pl-4">Contractor &amp; Support Fees</td>
                          <td className="py-2.5 text-right tabular-nums">$5,800.00</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 pl-4">Office &amp; Administrative</td>
                          <td className="py-2.5 text-right tabular-nums">$980.00</td>
                        </tr>
                        <tr className="bg-surface-secondary font-semibold text-ink-primary">
                          <td className="py-2.5 px-2 rounded-l-lg">Total Operating Expenses</td>
                          <td className="py-2.5 px-2 text-right tabular-nums rounded-r-lg">$8,200.00</td>
                        </tr>
                        <tr className="font-semibold text-navy-700">
                          <td className="pt-3">Net Operating Income</td>
                          <td className="pt-3 text-right tabular-nums">$16,300.00</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-xs text-ink-muted">
                      <strong className="text-ink-primary">Operating Checking Account (Fictional Example)</strong> — Month-End Reconciliation Summary
                    </div>
                    <table className="w-full text-sm border-collapse">
                      <tbody className="divide-y divide-surface-border text-ink-secondary">
                        <tr>
                          <td className="py-2.5">Statement Ending Balance</td>
                          <td className="py-2.5 text-right tabular-nums font-medium text-ink-primary">$42,180.50</td>
                        </tr>
                        <tr>
                          <td className="py-2.5">Add: Deposits in Transit</td>
                          <td className="py-2.5 text-right tabular-nums">$1,850.00</td>
                        </tr>
                        <tr>
                          <td className="py-2.5">Less: Outstanding Checks / Payments</td>
                          <td className="py-2.5 text-right tabular-nums">($1,120.25)</td>
                        </tr>
                        <tr className="bg-surface-secondary font-semibold text-ink-primary">
                          <td className="py-2.5 px-2 rounded-l-lg">Adjusted Bank Balance</td>
                          <td className="py-2.5 px-2 text-right tabular-nums rounded-r-lg">$42,910.25</td>
                        </tr>
                        <tr>
                          <td className="py-2.5">Book Ledger Ending Balance</td>
                          <td className="py-2.5 text-right tabular-nums font-medium text-ink-primary">$42,910.25</td>
                        </tr>
                        <tr className="font-semibold text-navy-700">
                          <td className="pt-3">Unreconciled Difference</td>
                          <td className="pt-3 text-right tabular-nums">$0.00</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
                <p className="mt-5 text-[11px] text-ink-muted leading-relaxed">
                  Note: All figures and company names above are purely fictional examples created to illustrate report structure and formatting. No real client data is shown.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
