'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Send,
  Instagram,
  Youtube,
  Twitter,
  MessageCircle,
  Github,
  Mail,
  ArrowUpRight,
  Lock,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useLanguage } from '@/context/LanguageContext';
import { sheetSync } from '@/lib/googleSheets';
import { MotionDisclosureMessage } from '@/components/motion/MotionPrimitives';
import { ThemeSelector } from '@/components/theme/ThemeSelector';

export function Footer() {
  const { locale } = useLanguage();
  const [emailInput, setEmailInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = emailInput.trim();
    if (!cleanEmail || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await sheetSync.newsletter({
        emailAddress: cleanEmail,
        subscriptionSource: typeof window !== 'undefined' ? window.location.pathname : 'footer_wire',
        consentGiven: true,
        status: 'SUBSCRIBED',
      });
      setSubscribed(true);
      setEmailInput('');
      setTimeout(() => setSubscribed(false), 5000);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Failed to link dispatch. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="w-full bg-[var(--color-bg)] text-[var(--color-text-primary)] border-t border-[var(--color-border)] relative z-10 overflow-hidden ultra-ui">
      {/* 1. DISPATCH BRIEFING BAR (Clean Architectural Split) */}
      <div className="border-b border-[var(--color-border)] px-6 sm:px-10 lg:px-16 py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-6 space-y-3 text-left">
            <span className="ultra-meta text-[10px] uppercase tracking-[0.26em] text-[var(--color-accent)] font-semibold block">
              Dispatch Wire / Newsletter
            </span>
            <h3 className="ultra-display text-2xl sm:text-4xl font-bold text-[var(--color-text-primary)]">
              Receive official{' '}
              <span className="ultra-editorial italic font-normal text-[var(--color-text-secondary)]">
                bulletins &amp; journals.
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] max-w-lg leading-relaxed">
              International summit announcements, youth research papers, and public transparency audits — delivered without tracking.
            </p>
          </div>

          <div className="lg:col-span-6 text-left">
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch border border-[var(--color-border-strong)] bg-[var(--color-surface)]">
                <div className="relative flex-1 flex items-center">
                  <Mail className="absolute left-4 w-4 h-4 text-[var(--color-text-muted)]" />
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="you@institution.org"
                    required
                    disabled={isSubmitting}
                    aria-label="Email address for newsletter"
                    className="w-full pl-11 pr-4 py-4 bg-transparent ultra-meta text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none disabled:opacity-50"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting || !emailInput.trim()}
                  className="px-7 py-4 bg-[var(--color-text-primary)] hover:bg-[var(--color-accent)] text-[var(--color-bg)] hover:text-[#F4F2ED] disabled:opacity-40 disabled:cursor-not-allowed ultra-meta text-xs font-bold uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  {isSubmitting ? (
                    <span>Linking...</span>
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

              <MotionDisclosureMessage
                message={subscribed ? 'Subscribed & synced to the Zenvitra dispatch ledger.' : null}
                role="status"
                className="ultra-meta text-[11px] text-[var(--color-text-primary)]"
              />
              <MotionDisclosureMessage
                message={!subscribed ? errorMessage : null}
                role="alert"
                className="ultra-meta text-[11px] text-rose-500"
              />
              {!subscribed && !errorMessage && (
                <p className="ultra-meta text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.16em] flex items-center gap-2">
                  <Lock className="w-3 h-3 text-[var(--color-accent)]" />
                  <span>Zero Spam &bull; Google Sheets Synced &bull; Unsubscribe Anytime</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* 2. ASYMMETRIC DIRECTORY */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[var(--color-border)]">
          {/* Identity Column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <BrandLogo size="lg" />
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-md">
              {locale === 'hi'
                ? 'ज़ेनवित्रा एक युवा-संचालित पारितंत्र है जहाँ विचार संवाद में, संवाद सहयोग में और सहयोग वास्तविक प्रभाव में बदलते हैं।'
                : 'A youth-led ecosystem for dialogue, leadership, conferences, media, and transparent civic impact — built by youth, for youth.'}
            </p>
            <div className="ultra-meta text-[11px] text-[var(--color-text-primary)] space-y-1 border-l-2 border-[var(--color-accent)] pl-4">
              <p className="uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Headquarters</p>
              <p>Udaipur, Rajasthan, India</p>
              <p className="text-[var(--color-text-secondary)]">By Youth. For Youth.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { href: 'https://x.com/zenvitra_', icon: Twitter, label: 'X' },
                { href: 'https://chat.whatsapp.com/Cmn9ihpEbRs7kLO1G83Fez', icon: MessageCircle, label: 'WhatsApp' },
                { href: 'https://instagram.com/zenvitrafoundation', icon: Instagram, label: 'Instagram' },
                { href: 'https://youtube.com/@zenvitrafoundation', icon: Youtube, label: 'YouTube' },
                { href: 'mailto:contact@zenvitra.xyz', icon: Mail, label: 'Email' },
                { href: 'https://github.com', icon: Github, label: 'GitHub' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={s.label}
                    className="w-10 h-10 border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] text-[var(--color-text-secondary)] hover:text-[#F4F2ED] flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Directory Columns */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <p className="ultra-meta text-[10px] uppercase tracking-[0.24em] text-[var(--color-accent)] font-semibold">
              Navigation
            </p>
            <ul className="space-y-2.5 text-xs ultra-meta text-[var(--color-text-secondary)]">
              <li><Link href="/about" className="hover:text-[var(--color-text-primary)] transition-colors">About Zenvitra</Link></li>
              <li><Link href="/vision" className="hover:text-[var(--color-text-primary)] transition-colors">Vision &amp; Roadmap</Link></li>
              <li><Link href="/mission" className="hover:text-[var(--color-text-primary)] transition-colors">Mission</Link></li>
              <li><Link href="/manifesto" className="hover:text-[var(--color-text-primary)] transition-colors">Manifesto</Link></li>
              <li><Link href="/team" className="hover:text-[var(--color-text-primary)] transition-colors">Leadership / Team</Link></li>
              <li><Link href="/join-core-team" className="hover:text-[var(--color-text-primary)] transition-colors">Join Core Team</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--color-text-primary)] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4 text-left">
            <p className="ultra-meta text-[10px] uppercase tracking-[0.24em] text-[var(--color-accent)] font-semibold">
              Ecosystem &amp; Experiences
            </p>
            <ul className="space-y-2.5 text-xs ultra-meta text-[var(--color-text-secondary)]">
              <li><Link href="/events" className="hover:text-[var(--color-text-primary)] transition-colors">Experiences &amp; MUNs</Link></li>
              <li><Link href="/discussions" className="hover:text-[var(--color-text-primary)] transition-colors">Discussions</Link></li>
              <li><Link href="/news" className="hover:text-[var(--color-text-primary)] transition-colors">Journal / News Wire</Link></li>
              <li><Link href="/press" className="hover:text-[var(--color-text-primary)] transition-colors">ZEN.PRESS Bureau</Link></li>
              <li><Link href="/pulse" className="hover:text-[var(--color-text-primary)] transition-colors">ZEN.PULSE Network</Link></li>
              <li><Link href="/host" className="hover:text-[var(--color-text-primary)] transition-colors">ZEN.HOST Chamber</Link></li>
              <li><Link href="/mun/matrix" className="hover:text-[var(--color-text-primary)] transition-colors">Portfolio Matrix</Link></li>
              <li><Link href="/forms" className="hover:text-[var(--color-text-primary)] transition-colors">ZEN.FORMS Studio</Link></li>
              <li><Link href="/docs" className="hover:text-[var(--color-text-primary)] transition-colors">ZEN.DOCS Studio</Link></li>
              <li><Link href="/payments" className="hover:text-[var(--color-text-primary)] transition-colors">ZEN.PAYMENTS</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4 text-left">
            <p className="ultra-meta text-[10px] uppercase tracking-[0.24em] text-[var(--color-accent)] font-semibold">
              Governance
            </p>
            <ul className="space-y-2.5 text-xs ultra-meta text-[var(--color-text-secondary)]">
              <li><Link href="/impact" className="hover:text-[var(--color-text-primary)] transition-colors">Impact Ledger</Link></li>
              <li><Link href="/constitution" className="hover:text-[var(--color-text-primary)] transition-colors">Constitution</Link></li>
              <li><Link href="/pricing" className="hover:text-[var(--color-text-primary)] transition-colors">Pricing</Link></li>
              <li><Link href="/guidelines" className="hover:text-[var(--color-text-primary)] transition-colors">Community Policy</Link></li>
              <li><Link href="/privacy" className="hover:text-[var(--color-text-primary)] transition-colors">Privacy (18+)</Link></li>
              <li><Link href="/privacy/minor" className="hover:text-[var(--color-text-primary)] transition-colors">Minor Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-[var(--color-text-primary)] transition-colors">Terms (18+)</Link></li>
              <li><Link href="/terms/minor" className="hover:text-[var(--color-text-primary)] transition-colors">Minor Terms</Link></li>
              <li><a href="mailto:secretariat@zenvitra.xyz" className="hover:text-[var(--color-text-primary)] transition-colors inline-flex items-center gap-1">Secretariat <ArrowUpRight className="w-3 h-3" /></a></li>
            </ul>
          </div>
        </div>

        {/* 3. OVERSIZED TYPOGRAPHIC SIGNATURE, THEME CONTROL & LEGAL LINE */}
        <div className="pt-10 space-y-6">
          <div
            aria-hidden="true"
            className="ultra-display font-bold text-[clamp(3rem,14vw,13rem)] leading-[0.82] tracking-[-0.055em] text-[var(--color-bg-secondary)] select-none pointer-events-none whitespace-nowrap overflow-hidden"
            style={{ WebkitTextStroke: '1px var(--color-border-strong)' }}
          >
            ZENVITRA
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ultra-meta text-[11px] text-[var(--color-text-muted)]">
            <span>&copy; 2026 ZENVITRA FOUNDATION &bull; ALL RIGHTS RESERVED</span>
            <ThemeSelector variant="segmented" />
            <span className="ultra-editorial italic text-sm text-[var(--color-text-primary)] tracking-[0.06em]">
              By Youth. For Youth.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
