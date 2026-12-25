'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import LiveTelemetryBanner from '@/components/home/LiveTelemetryBanner';
import { InteractiveWordHover, InteractiveWordGroup } from '@/components/home/InteractiveWordHover';
import { CreateEventModal } from '@/components/events/CreateEventModal';
import { ListConferenceModal } from '@/components/events/ListConferenceModal';
import { ZenithApplicationStatusModal } from '@/components/events/ZenithApplicationStatusModal';
import { FounderNoteRenderer } from '@/components/pulse/FounderNoteRenderer';
import { DiplomaticGlobe } from '@/components/visuals/DiplomaticGlobe';
import { UltraMonolithWebGL } from '@/components/visuals/UltraMonolithWebGL';
import { EcosystemShowcase } from '@/components/home/ultra/EcosystemShowcase';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { getFounderDirective, FounderDirective, useProtocolControls } from '@/lib/founderControl';

interface HomeClientProps {
  session: any;
}

const EASE = [0.19, 1, 0.22, 1] as const;

export default function HomeClient({ session }: HomeClientProps) {
  const { profile, isAuthenticated, isMockMode } = useAuth();
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const [hasSavedSession, setHasSavedSession] = useState(false);
  const { escrowMandateActive } = useProtocolControls();
  const [isListConferenceOpen, setIsListConferenceOpen] = useState(false);
  const [isEventSetupOpen, setIsEventSetupOpen] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);

  useEffect(() => {
    const checkSession = () => {
      try {
        setHasSavedSession(Boolean(localStorage.getItem('zenvitra_session_user')));
      } catch {
        setHasSavedSession(false);
      }
    };
    checkSession();
    window.addEventListener('storage', checkSession);
    window.addEventListener('zenvitra_auth_change', checkSession);
    return () => {
      window.removeEventListener('storage', checkSession);
      window.removeEventListener('zenvitra_auth_change', checkSession);
    };
  }, []);

  const [founderDirective, setFounderDirective] = useState<FounderDirective>(() => getFounderDirective());

  useEffect(() => {
    const handleUpdate = (e: any) => {
      setFounderDirective(e?.detail || getFounderDirective());
    };
    window.addEventListener('zenvitra_founder_update', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('zenvitra_founder_update', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  // Portal Flash Dissolve from Countdown sequence
  const [showFlashDissolve, setShowFlashDissolve] = useState(false);
  const [flashOpacity, setFlashOpacity] = useState(1);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const fromFlash = sessionStorage.getItem('from_portal_flash');
      if (fromFlash === 'true') {
        sessionStorage.removeItem('from_portal_flash');
        document.cookie = 'from_portal_flash=; path=/; max-age=0';
        setShowFlashDissolve(true);
        const timer = setTimeout(() => setFlashOpacity(0), 50);
        const cleanup = setTimeout(() => setShowFlashDissolve(false), 850);
        return () => {
          clearTimeout(timer);
          clearTimeout(cleanup);
        };
      }
    } catch {}
  }, []);

  const isUserLoggedIn = Boolean(profile || session?.user || isAuthenticated || isMockMode || hasSavedSession);
  const platformTargetHref = isUserLoggedIn ? '/pulse' : '/login?redirect=/pulse';

  const getProtocolTargetHref = (href: string) => {
    if (
      href.startsWith('/pulse') ||
      href.startsWith('/press') ||
      href.startsWith('/events') ||
      href.startsWith('/host') ||
      href.startsWith('/committee') ||
      href.startsWith('/mun') ||
      href.startsWith('/chat') ||
      href.startsWith('/docs') ||
      href.startsWith('/solutions')
    ) {
      return isUserLoggedIn ? href : `/login?redirect=${encodeURIComponent(href)}`;
    }
    return href;
  };

  // Authentic existing discussions already published in ZENVITRA
  const discussions = [
    {
      id: 'disc-marvel-doctor-doom-geopolitics',
      category: 'MARVEL & GEOPOLITICS',
      title: 'Doctor Doom, Latverian Sovereignty & Multiverse Incursions: Is authoritarian order justified when global systems fail?',
      author: '@yuveer',
      status: 'Open Debate',
    },
    {
      id: 'disc-standup-free-speech',
      category: 'POLITICS & FREE SPEECH',
      title: 'Samay Raina, Ranveer & Ashish Solanki: Is comedy & podcasting becoming a political crime?',
      author: '@yuveer',
      status: 'Open Debate',
    },
    {
      id: 'disc-neet-paper-leaks',
      category: 'EDUCATION & INTEGRITY',
      title: 'The NEET-UG Paper Leak Scandal: 2.4 Million students betrayed by systemic corruption.',
      author: '@yuveer',
      status: 'Academic Justice',
    },
    {
      id: 'disc-godi-media-collapse',
      category: 'MEDIA & DEMOCRACY',
      title: "The 'Godi Media' Surrender: Has Indian prime-time television traded truth for state theatrics?",
      author: '@yuveer',
      status: 'Fourth Pillar',
    },
    {
      id: 'disc-algorithmic-surveillance-dpdp',
      category: 'TECHNOLOGY & RIGHTS',
      title: 'Algorithmic Surveillance, Deepfakes & DPDP: Are youth sleepwalking into a digital panopticon?',
      author: '@yuveer',
      status: 'Digital Privacy',
    },
  ];

  // Matches live constitutional/ledger value in /impact, /about, /constitution, lib/founderControl.ts
  const allocationLabel = escrowMandateActive ? '10%' : 'OPEN';

  return (
    <div className="min-h-screen ultra-midnight overflow-x-clip ultra-ui relative selection:bg-[#4169E1] selection:text-[#F4F2ED]">
      {/* Portal Flash Dissolve Overlay */}
      {showFlashDissolve && (
        <div
          className="fixed inset-0 z-[9999] bg-[#F4F2ED] pointer-events-none transition-opacity duration-800 ease-out"
          style={{ opacity: flashOpacity }}
        />
      )}

      <Navbar />

      <main>
        {/* ══════════════════════════════════════════════════════════════
            01. OPENING HERO — REAL-TIME WEBGL ARCHITECTURAL SCULPTURE
            Midnight #080D19 × Brushed Silver × Cobalt #4169E1 Rim Light
            ══════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[var(--color-bg)]">
          {/* Background + Middle Ground: Bespoke GLSL Raymarched Z-Monolith Sculpture */}
          <div className="absolute inset-0 z-0">
            <UltraMonolithWebGL />
          </div>

          {/* Controlled left-side readability scrim (theme-adaptive) */}
          <div
            className="absolute inset-0 z-[1] pointer-events-none"
            style={{
              background: isLight
                ? 'linear-gradient(90deg, rgba(244,242,237,0.92) 0%, rgba(244,242,237,0.68) 46%, rgba(244,242,237,0.10) 100%)'
                : 'linear-gradient(90deg, rgba(8,13,25,0.88) 0%, rgba(8,13,25,0.58) 48%, rgba(8,13,25,0.14) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-40 z-[1] pointer-events-none"
            style={{
              background: isLight
                ? 'linear-gradient(180deg, rgba(244,242,237,0) 0%, #F4F2ED 100%)'
                : 'linear-gradient(180deg, rgba(8,13,25,0) 0%, #080D19 100%)',
            }}
          />

          {/* Top Institutional Datum */}
          <div className="relative z-10 pt-24 sm:pt-28 px-6 sm:px-10 lg:px-16">
            <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--color-border)] ultra-meta text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[var(--color-text-secondary)]">
              <span className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 bg-[var(--color-accent)]" />
                <span>By Youth. For Youth.</span>
              </span>
              <span className="hidden sm:inline text-[var(--color-text-muted)]">
                Dialogue &bull; Leadership &bull; Experiences &bull; Journal
              </span>
              <span className="text-[var(--color-text-muted)]">Udaipur, IN &bull; 24.58°N</span>
            </div>
          </div>

          {/* Foreground: Monumental Layered Typography */}
          <div className="relative z-10 px-6 sm:px-10 lg:px-16 py-12 sm:py-16">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-9 space-y-7 sm:space-y-9">
                <h1 className="text-[var(--color-text-primary)]">
                  <motion.span
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
                    className="block ultra-display font-bold text-[clamp(2.25rem,5.5vw,5.25rem)] sm:whitespace-nowrap"
                  >
                    A new generation.
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
                    className="block ultra-display font-bold text-[clamp(2.25rem,5.5vw,5.25rem)] text-[var(--color-text-secondary)] sm:whitespace-nowrap mt-1"
                  >
                    A new perspective.
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.28, ease: EASE }}
                    className="block ultra-editorial italic font-normal text-[clamp(2.5rem,5.8vw,5.5rem)] leading-[1.06] text-[var(--color-text-primary)] mt-1.5"
                  >
                    A new <span className="text-[var(--color-accent)]">Zen.</span>
                  </motion.span>
                </h1>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
                  className="max-w-xl"
                >
                  <InteractiveWordGroup>
                    <p className="ultra-ui text-[15px] sm:text-lg text-[var(--color-text-secondary)] leading-relaxed">
                      A platform where{' '}
                      <InteractiveWordHover termKey="youth" side="bottom" align="left">
                        <span className="text-[var(--color-text-primary)] underline decoration-[var(--color-accent)] underline-offset-4 cursor-pointer">
                          young minds
                        </span>
                      </InteractiveWordHover>{' '}
                      meet ideas, challenge perspectives and turn conversations into{' '}
                      <InteractiveWordHover termKey="escrow" side="bottom" align="left">
                        <span className="text-[var(--color-text-primary)] underline decoration-[var(--color-border-strong)] underline-offset-4 cursor-pointer">
                          meaningful action
                        </span>
                      </InteractiveWordHover>
                      .
                    </p>
                  </InteractiveWordGroup>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.52, ease: EASE }}
                  className="flex flex-wrap items-center gap-4 pt-2"
                >
                  <Link
                    href={platformTargetHref}
                    className="px-8 py-4 bg-[var(--color-text-primary)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-[#F4F2ED] transition-colors ultra-meta text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center gap-3"
                  >
                    <span>Explore Zenvitra</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/vision"
                    className="px-7 py-4 border border-[var(--color-border-strong)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors ultra-meta text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center gap-2.5"
                  >
                    <span>Discover Our Vision</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>

              {/* Right Column Utility Index — solid theme-aware plate prevents washout over 3D slab */}
              <div
                style={{
                  backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(8,13,25,0.94)',
                }}
                className="lg:col-span-3 flex flex-row lg:flex-col flex-wrap gap-x-6 gap-y-3 lg:items-end ultra-meta text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-primary)] px-4 py-3 lg:px-5 lg:py-4 border border-[var(--color-border-strong)] backdrop-blur-md w-fit lg:ml-auto"
              >
                <button
                  type="button"
                  onClick={() => setIsEventSetupOpen(true)}
                  className="ultra-link text-[var(--color-text-primary)] hover:text-[var(--color-accent)] cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                  <span>Event Setup</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowStatusModal(true)}
                  className="ultra-link text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-text-muted)]" />
                  <span>Application Status</span>
                </button>
                <Link href="/join-core-team" className="ultra-link text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
                  <span>Join Core Team</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Architectural Telemetry Strip */}
          <div
            style={{
              backgroundColor: isLight ? 'rgba(244,242,237,0.92)' : 'rgba(8,13,25,0.92)',
            }}
            className="relative z-10 border-t border-[var(--color-border)] backdrop-blur-sm px-6 sm:px-10 lg:px-16 py-3.5"
          >
            <LiveTelemetryBanner />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            02. THE MANIFESTO — EXPERIMENTAL EDITORIAL ARTWORK (Ivory #F4F2ED)
            ══════════════════════════════════════════════════════════════ */}
        <section className="ultra-ivory ultra-blueprint-light px-6 sm:px-10 lg:px-16 py-28 sm:py-40 border-t border-[rgba(11,16,29,0.15)]">
          <div className="max-w-[1440px] mx-auto space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-2">
                <span className="ultra-editorial italic text-6xl sm:text-8xl text-[#4169E1] leading-none block">
                  01
                </span>
                <span className="ultra-meta text-[10px] uppercase tracking-[0.26em] text-[#4B5364] mt-3 block">
                  The Manifesto
                </span>
              </div>

              <div className="lg:col-span-10 space-y-10">
                <motion.h2
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.85, ease: EASE }}
                  className="ultra-display font-bold text-[clamp(2.5rem,6.8vw,6.2rem)] text-[#0B101D] leading-[0.94]"
                >
                  The future is not something we wait for.
                  <span className="block ultra-editorial italic font-normal text-[#4169E1] mt-3">
                    It is something we build.
                  </span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-10 border-t border-[rgba(11,16,29,0.2)]">
                  <p className="md:col-span-5 ultra-editorial italic text-xl sm:text-2xl text-[#0B101D] leading-snug">
                    &ldquo;You can ignore a generation for only so long before it builds platforms of its own.&rdquo;
                  </p>
                  <div className="md:col-span-7 space-y-5 ultra-ui text-[15px] text-[#363D4E] leading-relaxed max-w-xl">
                    <p>
                      Zenvitra is not an MUN club or a single event portal. It is a permanent youth ecosystem connecting intellectual exchange, verifiable leadership, live experiences, independent journalism, and transparent social contribution.
                    </p>
                    <div className="flex flex-wrap gap-8 pt-2">
                      <Link
                        href="/manifesto"
                        className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#0B101D] hover:text-[#4169E1]"
                      >
                        <span>Read Full Manifesto</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/about"
                        className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5364] hover:text-[#0B101D]"
                      >
                        <span>About the Institution</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Architectural Metrics Rule (No fake stats — structural invariants only) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[rgba(11,16,29,0.2)] divide-y lg:divide-y-0 lg:divide-x divide-[rgba(11,16,29,0.16)]">
              {[
                { num: '100%', label: 'Sovereign Codebase' },
                { num: '0', label: 'Algorithmic Feeds' },
                { num: '0', label: 'Data Brokers / Trackers' },
                { num: allocationLabel, label: 'Charitable Allocation' },
              ].map((m) => (
                <div key={m.label} className="px-4 sm:px-8 py-8 flex items-baseline justify-between gap-4">
                  <span className="ultra-display text-3xl sm:text-5xl font-bold text-[#0B101D]">
                    {m.num}
                  </span>
                  <span className="ultra-meta text-[10px] uppercase tracking-[0.18em] text-[#4B5364] text-right">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conditional Founder's Directive — Signed Memorandum */}
        {founderDirective.isActive && (
          <section className="ultra-navy px-6 sm:px-10 lg:px-16 py-20 border-t border-[rgba(191,198,208,0.14)]">
            <div className="max-w-5xl mx-auto border-l-2 border-[#4169E1] pl-6 sm:pl-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[rgba(191,198,208,0.16)]">
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 overflow-hidden border border-[rgba(191,198,208,0.28)] shrink-0">
                    <Image
                      src="/assets/founder.png"
                      alt="Founder & System Architect"
                      fill
                      className="object-cover grayscale"
                    />
                  </div>
                  <div>
                    <span className="ultra-meta text-[10px] tracking-[0.24em] text-[#4169E1] uppercase font-semibold block">
                      {founderDirective.tag || "FOUNDER'S DIRECTIVE"} &bull; {founderDirective.priority}
                    </span>
                    <h3 className="ultra-editorial italic text-xl sm:text-2xl text-[#F4F2ED]">
                      {founderDirective.title || 'A Note from the Founder'}
                    </h3>
                  </div>
                </div>
                <span className="ultra-meta text-[10px] uppercase tracking-[0.2em] border border-[rgba(191,198,208,0.25)] px-3 py-1 text-[#BFC6D0]">
                  Verified Directive
                </span>
              </div>

              <div className="text-[#F4F2ED]">
                <FounderNoteRenderer
                  body={founderDirective.body}
                  defaultExpanded={true}
                  collapsible={true}
                  hideDuplicateTitle={true}
                  cardTitle={founderDirective.title || 'A Note from the Founder'}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[rgba(191,198,208,0.14)]">
                <div>
                  <p className="ultra-editorial italic text-lg text-[#F4F2ED]">
                    {founderDirective.author || 'Yuveer Chhatwani'}
                  </p>
                  <p className="ultra-meta text-[10px] text-[#A4ADBA] uppercase tracking-[0.2em]">
                    Founder, Zenvitra &bull; @founder
                  </p>
                </div>
                <Link
                  href={isUserLoggedIn ? '/pulse?user=yuveer' : `/login?redirect=${encodeURIComponent('/pulse?user=yuveer')}`}
                  className="ultra-link ultra-meta text-xs uppercase tracking-[0.18em] text-[#F4F2ED] hover:text-[#4169E1]"
                >
                  <span>Connect on Pulse</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* ══════════════════════════════════════════════════════════════
            03. THE ZENVITRA ECOSYSTEM — SIX DISTINCT VISUAL EXPERIENCES
            ══════════════════════════════════════════════════════════════ */}
        <EcosystemShowcase
          getHref={getProtocolTargetHref}
          allocationLabel={allocationLabel}
        />

        {/* ══════════════════════════════════════════════════════════════
            04. EXPERIENCES — "IDEAS DESERVE AN EXPERIENCE." (Midnight)
            ══════════════════════════════════════════════════════════════ */}
        <section className="ultra-midnight px-6 sm:px-10 lg:px-16 py-28 sm:py-36 border-t border-[rgba(191,198,208,0.16)]">
          <div className="max-w-[1440px] mx-auto space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[rgba(191,198,208,0.16)]">
              <div className="lg:col-span-8 space-y-3">
                <span className="ultra-meta text-[11px] uppercase tracking-[0.26em] text-[#4169E1] font-semibold block">
                  03 / Experiences &amp; Assemblies
                </span>
                <h2 className="ultra-display text-[clamp(2.6rem,6.5vw,5.8rem)] font-bold text-[#F4F2ED]">
                  Ideas deserve an{' '}
                  <span className="ultra-editorial italic font-normal text-[#BFC6D0]">experience.</span>
                </h2>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  href="/events"
                  className="ultra-link ultra-meta text-xs uppercase tracking-[0.2em] text-[#F4F2ED] hover:text-[#4169E1]"
                >
                  <span>All Summits &amp; MUNs</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Dominant Event Setup & Live Assemblies Plate (Zero seeded/fake events) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border border-[rgba(191,198,208,0.2)]">
              <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[420px] overflow-hidden bg-[#101827]">
                <Image
                  src="/assets/new-hero-monolith.png"
                  alt="Zenvitra Assembly & Summit Infrastructure"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover ultra-plate"
                />
                <div className="absolute top-6 left-6 px-3 py-1.5 bg-[#080D19]/90 border border-[rgba(191,198,208,0.3)] ultra-meta text-[10px] uppercase tracking-[0.2em] text-[#F4F2ED] force-dark">
                  Open to Verified Organizers
                </div>
              </div>

              <div className="lg:col-span-5 p-8 sm:p-12 bg-[#101827] flex flex-col justify-between space-y-10">
                <div className="space-y-5">
                  <span className="ultra-meta text-[10px] uppercase tracking-[0.24em] text-[#4169E1] font-semibold block">
                    Hosting Studio &bull; Offline &amp; Live
                  </span>
                  <h3 className="ultra-display text-3xl sm:text-5xl font-bold text-[#F4F2ED]">
                    Launch your
                    <span className="block ultra-editorial italic font-normal text-[#BFC6D0]">
                      own assembly.
                    </span>
                  </h3>
                  <p className="ultra-ui text-sm text-[#A4ADBA] leading-relaxed">
                    Host Model UNs, youth parliaments, and academic summits with automated country matrix allotments, live parliamentary dais control, and verifiable QR gate credentials.
                  </p>
                  <div className="ultra-meta text-[11px] text-[#BFC6D0] space-y-2 pt-3 border-t border-[rgba(191,198,208,0.14)]">
                    <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#4169E1]" /> Physical, Virtual &amp; Hybrid Formats</p>
                    <p className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-[#4169E1]" /> Verified by Secretariat Before Going Live</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => setIsEventSetupOpen(true)}
                    className="px-6 py-3.5 bg-[#F4F2ED] text-[#080D19] hover:bg-[#4169E1] hover:text-[#F4F2ED] transition-colors ultra-meta text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Launch Event Setup</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    href="/events"
                    className="px-5 py-3.5 border border-[rgba(191,198,208,0.3)] text-[#F4F2ED] hover:border-[#4169E1] transition-colors ultra-meta text-xs uppercase tracking-[0.18em]"
                  >
                    Browse Summits
                  </Link>
                </div>
              </div>
            </div>

            {/* Organizer Infrastructure Strip (No boxed cards) */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(191,198,208,0.16)] border-y border-[rgba(191,198,208,0.16)]">
              {[
                { num: 'E-01', title: 'Country Matrix Engine', desc: 'Dynamic allocations, committee quotas, and delegate dossier tracking.' },
                { num: 'E-02', title: 'Anti-Fraud QR Gate Entry', desc: 'Cryptographically signed passes built for rapid on-ground check-in.' },
                { num: 'E-03', title: 'Cashfree Passes & Student GST', desc: 'Direct UPI, card, and netbanking checkout with automated payouts.' },
              ].map((spec) => (
                <button
                  key={spec.num}
                  type="button"
                  onClick={() => setIsEventSetupOpen(true)}
                  className="text-left py-8 md:px-8 first:md:pl-0 last:md:pr-0 space-y-2.5 group cursor-pointer"
                >
                  <span className="ultra-meta text-[10px] tracking-[0.24em] text-[#4169E1]">{spec.num}</span>
                  <h4 className="ultra-editorial italic text-2xl text-[#F4F2ED] group-hover:text-[#4169E1] transition-colors">
                    {spec.title}
                  </h4>
                  <p className="ultra-ui text-xs text-[#A4ADBA] leading-relaxed">{spec.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            05. JOURNAL & ACTIVE DEBATES (Paper #EAE6DF — Editorial Publication)
            ══════════════════════════════════════════════════════════════ */}
        <section className="ultra-paper px-6 sm:px-10 lg:px-16 py-28 sm:py-36 border-t border-[rgba(11,16,29,0.18)]">
          <div className="max-w-[1440px] mx-auto space-y-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b-2 border-[#0B101D] pb-6">
              <div className="space-y-2">
                <span className="ultra-meta text-[10px] uppercase tracking-[0.26em] text-[#4169E1] font-semibold">
                  04 / Journal &amp; Public Record
                </span>
                <h2 className="ultra-display text-[clamp(2.4rem,6vw,5.4rem)] font-bold text-[#0B101D]">
                  Discussions that{' '}
                  <span className="ultra-editorial italic font-normal text-[#4B5364]">don&apos;t disappear.</span>
                </h2>
              </div>
              <div className="flex items-center gap-6">
                <Link href="/news" className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#0B101D] hover:text-[#4169E1]">
                  <span>Open Journal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/discussions" className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5364] hover:text-[#0B101D]">
                  <span>All Debates</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[rgba(11,16,29,0.18)] border-b border-[rgba(11,16,29,0.2)]">
              {discussions.map((d, idx) => (
                <Link
                  key={d.id}
                  href={`/discussions?id=${d.id}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 py-8 items-baseline hover:bg-[var(--color-surface)] transition-colors px-2 sm:px-4 -mx-2 sm:-mx-4"
                >
                  <div className="lg:col-span-3 flex items-center gap-3 ultra-meta text-[10px] uppercase tracking-[0.2em]">
                    <span className="text-[#4169E1] font-bold">0{idx + 1}</span>
                    <span className="text-[#4B5364]">{d.category}</span>
                  </div>
                  <div className="lg:col-span-7 space-y-1.5">
                    <h3 className="ultra-editorial text-xl sm:text-2xl text-[#0B101D] group-hover:text-[#4169E1] transition-colors leading-snug">
                      {d.title}
                    </h3>
                    <p className="ultra-meta text-[11px] text-[#4B5364]">
                      By {d.author} &bull; {d.status}
                    </p>
                  </div>
                  <div className="lg:col-span-2 flex lg:justify-end">
                    <span className="ultra-meta text-[10px] uppercase tracking-[0.2em] text-[#0B101D] group-hover:text-[#4169E1] inline-flex items-center gap-1.5">
                      <span>Read</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            06. COMMUNITY & GLOBAL NETWORK (Midnight #080D19)
            ══════════════════════════════════════════════════════════════ */}
        <section className="ultra-midnight px-6 sm:px-10 lg:px-16 py-28 sm:py-36 border-t border-[rgba(191,198,208,0.16)]">
          <div className="max-w-[1440px] mx-auto space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-8 space-y-4">
                <span className="ultra-meta text-[11px] uppercase tracking-[0.26em] text-[#4169E1] font-semibold block">
                  05 / Community
                </span>
                <h2 className="ultra-display text-[clamp(2.6rem,6.6vw,5.8rem)] font-bold text-[#F4F2ED]">
                  The next generation
                  <span className="block ultra-editorial italic font-normal text-[#BFC6D0]">
                    is already here.
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-4 space-y-5">
                <p className="ultra-ui text-sm sm:text-[15px] text-[#A4ADBA] leading-relaxed">
                  Join delegates, writers, organizers, and researchers building Zenvitra in the open. Zero inflated member counters — authentic participation only.
                </p>
                <div className="flex flex-wrap gap-6">
                  <Link href={platformTargetHref} className="ultra-link ultra-meta text-xs uppercase tracking-[0.2em] text-[#F4F2ED] hover:text-[#4169E1]">
                    <span>Enter Community</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link href="/join-core-team" className="ultra-link ultra-meta text-xs uppercase tracking-[0.2em] text-[#A4ADBA] hover:text-[#F4F2ED]">
                    <span>Apply to Core Team</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <DiplomaticGlobe />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            07. IMPACT — SINCERE ALLOCATION PRINCIPLE (Ivory #F4F2ED)
            ══════════════════════════════════════════════════════════════ */}
        <section className="ultra-ivory px-6 sm:px-10 lg:px-16 py-28 sm:py-36 border-t border-[rgba(11,16,29,0.15)]">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="ultra-meta text-[11px] uppercase tracking-[0.26em] text-[#4169E1] font-semibold block">
                06 / Impact &amp; Transparency
              </span>
              <h2 className="ultra-display text-[clamp(2.6rem,6vw,5.4rem)] font-bold text-[#0B101D]">
                Participation should{' '}
                <span className="ultra-editorial italic font-normal text-[#4169E1]">
                  mean something.
                </span>
              </h2>
              <p className="ultra-ui text-[15px] sm:text-base text-[#363D4E] leading-relaxed max-w-xl">
                Our documented civic commitment dedicates net-profit allocations every 6 months toward student scholarships, educational kits, and school infrastructure — verified publicly through receipts and documentation. We publish zero unsupported beneficiary claims.
              </p>
              <div className="flex flex-wrap gap-8 pt-2">
                <Link
                  href="/impact"
                  className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#0B101D] hover:text-[#4169E1]"
                >
                  <span>View Impact Ledger</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/constitution"
                  className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5364] hover:text-[#0B101D]"
                >
                  <span>Read Constitution</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Restrained architectural allocation diagram */}
            <div className="lg:col-span-5 border border-[rgba(11,16,29,0.22)] p-8 sm:p-10 bg-[#EAE6DF] space-y-6">
              <div className="flex items-baseline justify-between border-b border-[rgba(11,16,29,0.18)] pb-4">
                <span className="ultra-meta text-[10px] uppercase tracking-[0.22em] text-[#4B5364]">
                  Active Charter Ratio
                </span>
                <span className="ultra-meta text-[10px] uppercase tracking-[0.22em] text-[#4169E1] font-semibold">
                  Every 6 Months
                </span>
              </div>
              <div className="ultra-display text-7xl sm:text-8xl font-bold text-[#0B101D]">
                {allocationLabel}
              </div>
              <div className="w-full h-2.5 bg-[#0B101D]/10 flex overflow-hidden">
                <div className="h-full bg-[#4169E1]" style={{ width: escrowMandateActive ? '10%' : '0%' }} />
              </div>
              <p className="ultra-meta text-[11px] text-[#4B5364] leading-relaxed">
                Public documentation cycle • Receipts &amp; field video proof scheduled every 6 months.
              </p>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            08. FINAL INSTALLATION — CLOSING MONUMENT (Midnight #080D19)
            ══════════════════════════════════════════════════════════════ */}
        <section className="ultra-midnight ultra-blueprint-dark px-6 sm:px-10 lg:px-16 py-32 sm:py-44 border-t border-[rgba(191,198,208,0.18)]">
          <div className="max-w-[1440px] mx-auto space-y-12">
            <span className="ultra-meta text-[11px] uppercase tracking-[0.28em] text-[#4169E1] font-semibold block">
              Closing / Zenvitra
            </span>
            <h2 className="ultra-display font-bold text-[clamp(2.8rem,7.8vw,7.4rem)] text-[#F4F2ED] leading-[0.92]">
              The future needs more than observers.
              <span className="block ultra-editorial italic font-normal text-[#BFC6D0] mt-2">
                It needs <span className="text-[#4169E1]">participants.</span>
              </span>
            </h2>

            <div className="pt-8 border-t border-[rgba(191,198,208,0.18)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <Link
                href={platformTargetHref}
                className="px-9 py-5 bg-[#F4F2ED] text-[#080D19] hover:bg-[#4169E1] hover:text-[#F4F2ED] transition-colors ultra-meta text-xs font-bold uppercase tracking-[0.22em] inline-flex items-center justify-center gap-3 w-full sm:w-auto"
              >
                <span>Become Part of the Movement</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="ultra-editorial italic text-xl text-[#BFC6D0]">
                By Youth. For Youth.
              </span>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <CreateEventModal
        isOpen={isEventSetupOpen}
        onClose={() => setIsEventSetupOpen(false)}
      />

      <ListConferenceModal
        isOpen={isListConferenceOpen}
        onClose={() => setIsListConferenceOpen(false)}
      />

      <ZenithApplicationStatusModal
        isOpen={showStatusModal}
        onClose={() => setShowStatusModal(false)}
      />
    </div>
  );
}
