'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

interface EcosystemShowcaseProps {
  getHref: (href: string) => string;
  allocationLabel: string;
}

const EASE = [0.19, 1, 0.22, 1] as const;

/**
 * Six genuinely distinct visual compositions — ZERO repeated 6-card grid.
 * Each vertical has its own surface polarity, typographic rhythm, and custom SVG/plate art.
 */
export function EcosystemShowcase({ getHref, allocationLabel }: EcosystemShowcaseProps) {
  return (
    <section id="ecosystem" className="w-full overflow-x-clip">
      {/* ── ECOSYSTEM CHAPTER HEADER (Midnight) ── */}
      <div className="ultra-midnight ultra-blueprint-dark px-6 sm:px-10 lg:px-16 py-20 sm:py-24 border-t border-[rgba(191,198,208,0.16)]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <span className="ultra-meta text-[11px] uppercase tracking-[0.28em] text-[#4169E1] font-semibold block">
              02 / The Zenvitra Ecosystem
            </span>
            <h2 className="ultra-display text-[clamp(2.8rem,7vw,6.2rem)] font-bold text-[#F4F2ED]">
              Six verticals.
              <span className="block ultra-editorial italic font-normal text-[#BFC6D0] mt-1">
                Six distinct architectures.
              </span>
            </h2>
          </div>
          <p className="lg:col-span-4 ultra-ui text-sm sm:text-[15px] text-[#A4ADBA] leading-relaxed lg:text-right max-w-sm lg:ml-auto">
            Not a grid of identical modules. Each pillar is composed around its own intellectual role within one coherent youth ecosystem.
          </p>
        </div>
      </div>

      {/* ── 01. DIALOGUE (Ivory #F4F2ED — Intersecting Opposing Typography) ── */}
      <div className="ultra-ivory px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-[rgba(11,16,29,0.15)] overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center gap-4 ultra-meta text-[11px] uppercase tracking-[0.24em] text-[#4B5364]">
              <span className="text-[#4169E1] font-bold">01</span>
              <span className="h-px w-10 bg-[#0B101D]/25" />
              <span>Intellectual Exchange</span>
            </div>

            <div className="space-y-1">
              <h3 className="ultra-display text-[clamp(3.2rem,8.5vw,7.4rem)] font-bold text-[#0B101D]">
                Dialogue
              </h3>
              <p className="ultra-editorial italic text-[clamp(1.6rem,3.6vw,3rem)] text-[#4169E1] pl-6 sm:pl-14">
                where disagreement builds clarity.
              </p>
            </div>

            <p className="ultra-ui text-[15px] sm:text-base text-[#363D4E] leading-relaxed max-w-xl">
              Long-form youth debates, moderated caucuses, and chronological discourse designed to survive beyond hourly outrage cycles.
            </p>

            <div className="pt-2 flex flex-wrap gap-8">
              <Link
                href={getHref('/discussions')}
                className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#0B101D] hover:text-[#4169E1]"
              >
                <span>Open Discussions</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href={getHref('/pulse')}
                className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5364] hover:text-[#0B101D]"
              >
                <span>Enter ZEN.PULSE</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Bespoke dialectic opposing-axis SVG */}
          <div className="lg:col-span-5 border-y border-[rgba(11,16,29,0.16)] py-10">
            <svg viewBox="0 0 420 260" className="w-full h-auto" fill="none" aria-hidden="true">
              <line x1="20" y1="130" x2="400" y2="130" stroke="#0B101D" strokeOpacity="0.25" strokeWidth="1" />
              <line x1="210" y1="16" x2="210" y2="244" stroke="#4169E1" strokeWidth="1" />
              <path d="M40 80 L210 130 L40 180" stroke="#0B101D" strokeWidth="1.25" />
              <path d="M380 80 L210 130 L380 180" stroke="#4169E1" strokeWidth="1.25" />
              <circle cx="210" cy="130" r="6" fill="#4169E1" />
              <circle cx="210" cy="130" r="46" stroke="#0B101D" strokeOpacity="0.2" strokeDasharray="3 5" />
              <text x="26" y="64" fill="#4B5364" fontSize="10" fontFamily="monospace" letterSpacing="2">THESIS</text>
              <text x="322" y="64" fill="#4169E1" fontSize="10" fontFamily="monospace" letterSpacing="2">ANTITHESIS</text>
              <text x="172" y="218" fill="#0B101D" fontSize="10" fontFamily="monospace" letterSpacing="2">SYNTHESIS</text>
            </svg>
          </div>
        </div>
      </div>

      {/* ── 02. LEADERSHIP (Deep Navy #101827 — Monumental Vertical Elevation) ── */}
      <div className="ultra-navy px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-[rgba(191,198,208,0.14)]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Tall architectural elevation columns */}
          <div className="lg:col-span-5 grid grid-cols-4 gap-3 sm:gap-4 items-end min-h-[260px] lg:min-h-[360px] border-b border-[rgba(191,198,208,0.2)] pb-4 order-2 lg:order-1">
            {[
              { h: '48%', code: 'D-01', label: 'Chair' },
              { h: '70%', code: 'D-02', label: 'Envoy' },
              { h: '88%', code: 'D-03', label: 'Dais' },
              { h: '100%', code: 'D-04', label: 'Secretariat', accent: true },
            ].map((col) => (
              <div key={col.code} className="flex flex-col justify-end h-full gap-2">
                <span className="ultra-meta text-[9px] text-[#A4ADBA] tracking-[0.16em]">
                  {col.code}
                </span>
                <div
                  className={`w-full border ${
                    col.accent
                      ? 'bg-[#4169E1] border-[#4169E1]'
                      : 'bg-[#080D19] border-[rgba(191,198,208,0.25)]'
                  }`}
                  style={{ height: col.h }}
                />
                <span className="ultra-meta text-[10px] text-[#F4F2ED] uppercase tracking-[0.12em]">
                  {col.label}
                </span>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-7 flex flex-col justify-between space-y-8 order-1 lg:order-2 lg:pl-8"
          >
            <div className="space-y-5">
              <div className="flex items-center gap-4 ultra-meta text-[11px] uppercase tracking-[0.24em] text-[#A4ADBA]">
                <span className="text-[#4169E1] font-bold">02</span>
                <span className="h-px w-10 bg-[#BFC6D0]/30" />
                <span>Responsibility &amp; Direction</span>
              </div>
              <h3 className="ultra-display text-[clamp(3.2rem,8vw,6.8rem)] font-bold text-[#F4F2ED]">
                Leadership
              </h3>
              <p className="ultra-editorial italic text-2xl sm:text-3xl text-[#BFC6D0] max-w-xl leading-snug">
                Earned at the podium, verified in permanent records.
              </p>
              <p className="ultra-ui text-[15px] text-[#A4ADBA] leading-relaxed max-w-xl">
                Lead committees, manage conference secretariats, maintain verifiable Model UN CVs, and build institutional capability inside ZEN.HOST and ZEN.MUN.
              </p>
            </div>

            <div className="flex flex-wrap gap-8 pt-6 border-t border-[rgba(191,198,208,0.16)]">
              <Link
                href={getHref('/host')}
                className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F2ED] hover:text-[#4169E1]"
              >
                <span>Open ZEN.HOST</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cv"
                className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#A4ADBA] hover:text-[#F4F2ED]"
              >
                <span>Model UN CV</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/join-core-team"
                className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#A4ADBA] hover:text-[#F4F2ED]"
              >
                <span>Join Core Team</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── 03. EXPERIENCES (Midnight #080D19 — Full-Bleed Plate Frame) ── */}
      <div className="ultra-midnight border-t border-[rgba(191,198,208,0.16)] grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 px-6 sm:px-10 lg:px-16 py-24 sm:py-32 flex flex-col justify-between space-y-10">
          <div className="space-y-5">
            <div className="flex items-center gap-4 ultra-meta text-[11px] uppercase tracking-[0.24em] text-[#A4ADBA]">
              <span className="text-[#4169E1] font-bold">03</span>
              <span className="h-px w-10 bg-[#BFC6D0]/30" />
              <span>Participation</span>
            </div>
            <h3 className="ultra-display text-[clamp(3rem,7.2vw,6.2rem)] font-bold text-[#F4F2ED]">
              Experiences
            </h3>
            <p className="ultra-ui text-[15px] text-[#A4ADBA] leading-relaxed max-w-md">
              Conferences, parliamentary chambers, live assemblies, and cultural summits backed by country matrices, Cashfree passes, and anti-fraud QR entry.
            </p>
          </div>

          <Link
            href={getHref('/events')}
            className="w-fit px-7 py-4 bg-[#F4F2ED] text-[#080D19] hover:bg-[#4169E1] hover:text-[#F4F2ED] transition-colors ultra-meta text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center gap-3"
          >
            <span>Explore Summits</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[480px] overflow-hidden border-t lg:border-t-0 lg:border-l border-[rgba(191,198,208,0.16)]">
          <Image
            src="/assets/new-hero-monolith.png"
            alt="Zenvitra live assemblies and summits"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover ultra-plate"
          />
          <div className="absolute inset-0 bg-[#080D19]/35 pointer-events-none" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between ultra-meta text-[10px] uppercase tracking-[0.2em] text-[#F4F2ED] force-dark">
            <span>Plate 03 / Assemblies</span>
            <span className="border border-[#F4F2ED]/40 px-2.5 py-1 bg-[#080D19]/80 force-dark">
              Offline &amp; Live Chambers
            </span>
          </div>
        </div>
      </div>

      {/* ── 04. COMMUNITY (Ivory #F4F2ED — Connected Constellation Ribbon) ── */}
      <div className="ultra-ivory px-6 sm:px-10 lg:px-16 py-24 sm:py-28 border-t border-[rgba(11,16,29,0.15)]">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-4 ultra-meta text-[11px] uppercase tracking-[0.24em] text-[#4B5364]">
                <span className="text-[#4169E1] font-bold">04</span>
                <span className="h-px w-10 bg-[#0B101D]/25" />
                <span>Collective Identity</span>
              </div>
              <h3 className="ultra-display text-[clamp(3rem,7.2vw,6.2rem)] font-bold text-[#0B101D]">
                Community
              </h3>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="ultra-ui text-[15px] text-[#363D4E] leading-relaxed">
                A zero-algorithm network linking schools, universities, independent writers, and youth councils across formats — built without fake counts or fabricated social proof.
              </p>
              <Link
                href={getHref('/chat')}
                className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#0B101D] hover:text-[#4169E1]"
              >
                <span>Enter ZEN.CHAT</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Connected network architectural graphic */}
          <div className="border-y border-[rgba(11,16,29,0.16)] py-8 overflow-x-auto">
            <div className="min-w-[640px] grid grid-cols-5 items-center gap-4 ultra-meta text-[10px] uppercase tracking-[0.18em]">
              {['Delegations', 'Writers', 'Chairs', 'Organizers', 'Researchers'].map((node, idx) => (
                <div key={node} className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 border border-[#0B101D] bg-[#4169E1] shrink-0" />
                  <span className="text-[#0B101D] font-semibold">{node}</span>
                  {idx < 4 && <span className="flex-1 h-px bg-[#0B101D]/25" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── 05. IMPACT (Deep Navy #101827 — Monumental Numerical Clarity) ── */}
      <div className="ultra-navy px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-[rgba(191,198,208,0.16)]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-2">
            <div className="flex items-center gap-4 ultra-meta text-[11px] uppercase tracking-[0.24em] text-[#A4ADBA] mb-4">
              <span className="text-[#4169E1] font-bold">05</span>
              <span className="h-px w-10 bg-[#BFC6D0]/30" />
              <span>Contribution Principle</span>
            </div>
            <div className="ultra-display font-bold text-[clamp(4.8rem,12vw,10rem)] text-[#F4F2ED] leading-[0.82]">
              {allocationLabel}
            </div>
            <p className="ultra-meta text-[11px] uppercase tracking-[0.22em] text-[#4169E1] pt-3">
              Charitable Allocation Mandate
            </p>
          </div>

          <div className="lg:col-span-7 lg:border-l border-[rgba(191,198,208,0.2)] lg:pl-12 space-y-6">
            <h3 className="ultra-editorial italic text-3xl sm:text-5xl text-[#F4F2ED] leading-tight">
              Participation should mean something beyond a certificate.
            </h3>
            <p className="ultra-ui text-[15px] text-[#A4ADBA] leading-relaxed max-w-2xl">
              Zenvitra commits to a transparent public allocation principle dedicated to student scholarships, educational kits, and rural school initiatives. No invented beneficiary numbers — every distribution is meant to be documented publicly with receipts.
            </p>
            <Link
              href="/impact"
              className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F2ED] hover:text-[#4169E1]"
            >
              <span>Inspect Impact Ledger</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── 06. JOURNAL (Paper #EAE6DF — Independent Magazine Masthead) ── */}
      <div className="ultra-paper px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-[rgba(11,16,29,0.18)]">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-wrap items-baseline justify-between gap-6 border-b-2 border-[#0B101D] pb-5">
            <div className="flex items-baseline gap-6 sm:gap-8">
              <span className="ultra-meta text-sm font-bold text-[#4169E1] shrink-0">06</span>
              <h3 className="ultra-display text-[clamp(3rem,7.2vw,6rem)] font-bold text-[#0B101D]">
                Journal
              </h3>
            </div>
            <span className="ultra-meta text-[11px] uppercase tracking-[0.24em] text-[#4B5364]">
              Independent Youth Publication &amp; Wire
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(11,16,29,0.18)]">
            {[
              { tag: 'Editorial Series', title: 'Youth Voices', desc: 'First-person essays and arguments written by students across campuses.', href: '/press' },
              { tag: 'Analysis & Law', title: 'Legal Perspectives', desc: 'Policy briefs, constitutional readings, and verified primary-source citations.', href: '/solutions' },
              { tag: 'Live Dispatches', title: 'News Wire', desc: 'Independent reporting submitted directly by verified youth correspondents.', href: '/news' },
            ].map((col) => (
              <Link
                key={col.title}
                href={col.href}
                className="group py-8 md:py-2 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-2.5">
                  <span className="ultra-meta text-[10px] uppercase tracking-[0.22em] text-[#4169E1] font-semibold">
                    {col.tag}
                  </span>
                  <h4 className="ultra-editorial italic text-3xl text-[#0B101D] group-hover:text-[#4169E1] transition-colors">
                    {col.title}
                  </h4>
                  <p className="ultra-ui text-sm text-[#363D4E] leading-relaxed">
                    {col.desc}
                  </p>
                </div>
                <span className="ultra-meta text-[11px] uppercase tracking-[0.2em] text-[#0B101D] inline-flex items-center gap-1.5 group-hover:text-[#4169E1] transition-colors">
                  <span>Enter Desk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
