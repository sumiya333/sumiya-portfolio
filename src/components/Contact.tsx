"use client";

import { FormEvent, useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, Send } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PORTFOLIO_CONFIG.links.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatusMessage("Opening your email client with your message details.");
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-surface-secondary">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
                Contact
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink-primary tracking-tight">
                {PORTFOLIO_CONFIG.contact.headline}
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {PORTFOLIO_CONFIG.contact.supportingText}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white border border-surface-border p-4">
                <a
                  href={`mailto:${PORTFOLIO_CONFIG.links.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-navy-50 text-navy-700 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-ink-muted font-medium">
                      Email
                    </p>
                    <p className="text-sm font-medium text-ink-primary truncate group-hover:text-navy-700 transition-colors">
                      {PORTFOLIO_CONFIG.links.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg text-ink-muted hover:text-navy-700 hover:bg-surface-secondary transition-colors shrink-0"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PORTFOLIO_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl bg-white border border-surface-border p-4 hover:border-navy-200 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-xl bg-navy-50 text-navy-700 flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-ink-muted font-medium">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-ink-primary group-hover:text-navy-700">
                      Connect
                    </p>
                  </div>
                </a>

                <a
                  href={PORTFOLIO_CONFIG.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl bg-white border border-surface-border p-4 hover:border-navy-200 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-xl bg-navy-50 text-navy-700 flex items-center justify-center shrink-0">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-ink-muted font-medium">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-ink-primary group-hover:text-navy-700">
                      sumiya333
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Email Composer Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white border border-surface-border p-6 sm:p-8 shadow-[0_2px_16px_rgba(16,42,67,0.03)] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-ink-secondary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-surface-border bg-surface-secondary/50 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-ink-secondary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-surface-border bg-surface-secondary/50 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Bookkeeping support inquiry"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-surface-border bg-surface-secondary/50 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me a little about your bookkeeping needs..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-surface-border bg-surface-secondary/50 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 transition-all resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy-700 text-white text-sm font-medium hover:bg-navy-800 transition-colors shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
                <p className="text-[11px] text-ink-muted">
                  {statusMessage || "Opens your default email app with your message pre-filled."}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
