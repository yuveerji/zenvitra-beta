'use client';

import React, { useState } from 'react';
import {
  Send,
  MessageSquare,
  Globe2,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { sheetSync } from '@/lib/googleSheets';
import { MotionDisclosureMessage } from '@/components/motion/MotionPrimitives';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'General Inquiries & Partnerships',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message || submitting) return;

    setSubmitting(true);
    setErrorMsg(null);

    try {
      await sheetSync.contact({
        fullName: formData.name || 'Anonymous Inquirer',
        email: formData.email,
        subject: formData.subject || formData.department,
        queryType: formData.department,
        message: formData.message,
        sourceUrl: '/contact',
        status: 'PENDING_REVIEW',
      });
      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to transmit dispatch. Please try again or email directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const dispatchChannels = [
    {
      index: '01',
      title: 'Secretariat & Partnerships',
      email: 'secretariat@zenvitra.xyz',
      detail: 'Model UN alliances, school partnerships & delegation logistics.',
    },
    {
      index: '02',
      title: 'Press & Research Bureau',
      email: 'press@zenvitra.xyz',
      detail: 'Student journalistic submissions, columns & editorial inquiries.',
    },
    {
      index: '03',
      title: 'Genesis Council Core',
      email: 'council@zenvitra.xyz',
      detail: 'Executive recruitment, architectural oversight & grant auditing.',
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text-primary)] overflow-x-clip ultra-ui flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        {/* Masthead */}
        <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 px-6 sm:px-10 lg:px-16 border-b border-[var(--color-border)] bg-[var(--color-bg)]">
          <div className="max-w-[1440px] mx-auto space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--color-border)] ultra-meta text-[10px] sm:text-[11px] uppercase tracking-[0.26em]">
              <span className="text-[var(--color-accent)] font-semibold">Direct Sovereign Dispatch</span>
              <span className="text-[var(--color-text-muted)]">Udaipur, Rajasthan, India</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <h1 className="ultra-display font-bold text-[clamp(2.8rem,7.2vw,6.2rem)] leading-[0.94] text-[var(--color-text-primary)]">
                  Connect with the{' '}
                  <span className="ultra-editorial italic font-normal text-[var(--color-text-secondary)]">
                    network.
                  </span>
                </h1>
              </div>
              <p className="lg:col-span-4 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                Reach out to our leadership council, submit research dispatches, or initiate institutional partnerships directly.
              </p>
            </div>
          </div>
        </section>

        {/* Directory & Form Split */}
        <section className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 bg-[var(--color-bg-secondary)]">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Official Bureaus */}
            <div className="lg:col-span-5 space-y-8">
              <div className="border-b border-[var(--color-border-strong)] pb-3 flex items-center justify-between">
                <span className="ultra-meta text-[11px] uppercase tracking-[0.24em] text-[var(--color-accent)] font-semibold">
                  Official Bureaus
                </span>
                <span className="ultra-meta text-[10px] text-[var(--color-text-muted)]">Direct Mail</span>
              </div>

              <div className="divide-y divide-[var(--color-border)] border-b border-[var(--color-border)]">
                {dispatchChannels.map((channel) => (
                  <div key={channel.index} className="py-6 space-y-1.5">
                    <div className="flex items-center justify-between ultra-meta text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                      <span>{channel.title}</span>
                      <span className="text-[var(--color-accent)] font-semibold">{channel.index}</span>
                    </div>
                    <a
                      href={`mailto:${channel.email}`}
                      className="ultra-editorial italic text-xl sm:text-2xl text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors inline-flex items-center gap-2"
                    >
                      <span>{channel.email}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>
                    <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed pt-1">
                      {channel.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Community Links */}
              <div className="space-y-3">
                <span className="ultra-meta text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-muted)] block">
                  Community Channels
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="https://chat.whatsapp.com/Cmn9ihpEbRs7kLO1G83Fez"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-colors flex items-center justify-between ultra-meta text-xs text-[var(--color-text-primary)]"
                  >
                    <span className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[var(--color-accent)]" />
                      <span>WhatsApp</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-text-muted)]" />
                  </a>
                  <a
                    href="https://x.com/zenvitra_"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-colors flex items-center justify-between ultra-meta text-xs text-[var(--color-text-primary)]"
                  >
                    <span className="flex items-center gap-2">
                      <Globe2 className="w-4 h-4 text-[var(--color-accent)]" />
                      <span>@zenvitra_</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-text-muted)]" />
                  </a>
                </div>
              </div>

              <div className="border-l-2 border-[var(--color-accent)] pl-4 py-1 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                  All messages are routed directly to active council members without third-party ad tracking.
                </p>
              </div>
            </div>

            {/* Right: Dispatch Form */}
            <div className="lg:col-span-7 border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-7 sm:p-12">
              {submitted ? (
                <div className="py-12 space-y-6 text-left">
                  <div className="w-12 h-12 bg-[var(--color-accent-soft)] border border-[var(--color-accent)] flex items-center justify-center text-[var(--color-accent)]">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="ultra-display font-bold text-3xl text-[var(--color-text-primary)]">
                      Dispatch Transmitted
                    </h2>
                    <p className="text-sm text-[var(--color-text-secondary)] max-w-md leading-relaxed">
                      Your message has been logged to our council dispatch queue. A representative will respond to{' '}
                      <strong className="text-[var(--color-text-primary)]">{formData.email}</strong>.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        department: 'General Inquiries & Partnerships',
                        subject: '',
                        message: '',
                      });
                    }}
                    className="px-6 py-3.5 bg-[var(--color-text-primary)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-[#F4F2ED] ultra-meta text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                  >
                    Send Another Dispatch
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-[var(--color-border)] pb-4 space-y-1">
                    <h2 className="ultra-display font-bold text-2xl sm:text-3xl text-[var(--color-text-primary)]">
                      Transmit Dispatch
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--color-text-secondary)]">
                      Complete the fields below to reach the appropriate bureau.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="ultra-meta text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-secondary)] block">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3.5 bg-[var(--color-bg)] border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] text-xs ultra-meta focus:outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="ultra-meta text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-secondary)] block">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@institution.org"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3.5 bg-[var(--color-bg)] border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] text-xs ultra-meta focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-dept" className="ultra-meta text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-secondary)] block">
                      Target Bureau *
                    </label>
                    <select
                      id="contact-dept"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-4 py-3.5 bg-[var(--color-bg)] border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] text-xs ultra-meta focus:outline-none"
                    >
                      <option>General Inquiries &amp; Partnerships</option>
                      <option>Model UN &amp; Summit OS Inquiries</option>
                      <option>ZEN.PRESS Journalistic Submissions</option>
                      <option>Government School Grants &amp; 10% Ledger</option>
                      <option>Genesis Council Executive Inquiry</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-subject" className="ultra-meta text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-secondary)] block">
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      placeholder="e.g. Collaboration on Youth Summit 2026"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3.5 bg-[var(--color-bg)] border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] text-xs ultra-meta focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="ultra-meta text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-secondary)] block">
                      Transmission Details *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      placeholder="Outline your proposal, dispatch notes, or inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3.5 bg-[var(--color-bg)] border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] text-sm ultra-ui focus:outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <MotionDisclosureMessage
                    message={errorMsg}
                    role="alert"
                    className="ultra-meta text-xs text-rose-500"
                  />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-[var(--color-text-primary)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-[#F4F2ED] disabled:opacity-50 ultra-meta text-xs font-bold uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <span>{submitting ? 'Transmitting...' : 'Transmit Dispatch'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
