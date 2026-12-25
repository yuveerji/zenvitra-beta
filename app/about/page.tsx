'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Shield,
  FileText,
  Newspaper,
  Globe2,
  HeartHandshake,
  Lock,
  Users,
} from 'lucide-react';
import { EnterZenvitraButton } from '@/components/ui/EnterZenvitraButton';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { InteractiveWordHover } from '@/components/home/InteractiveWordHover';

export default function AboutUsPage() {
  const pillars = [
    {
      icon: Globe2,
      num: '01',
      title: 'Open Assembly & Chamber Matrix',
      desc: 'Real-time discussion chambers, moderated caucuses, resolution tabling, and accredited assembly passports for youth, thinkers, and delegates worldwide.',
      tag: 'ASSEMBLY GRID',
      termKey: 'assembly-os',
      href: '/events',
      ctaText: 'Explore Assembly Grid',
    },
    {
      icon: FileText,
      num: '02',
      title: 'Solutions Policy Chamber',
      desc: 'Open-source civic policy repository where anyone can co-author, sponsor, and ratify real-world solutions to global challenges with verified sources.',
      tag: 'CIVIC DRAFTING',
      termKey: 'solutions-chamber',
      href: '/solutions',
      ctaText: 'Open Policy Chamber',
    },
    {
      icon: Newspaper,
      num: '03',
      title: 'Independent Press Bureau',
      desc: 'ZEN.FLUX vertical video dispatches and long-form investigative journalism with verifiable citation auditing and open peer review.',
      tag: 'OPEN JOURNALISM',
      termKey: 'sources-and-senses',
      href: '/press',
      ctaText: 'Read Press Bureau',
    },
    {
      icon: HeartHandshake,
      num: '04',
      title: '10% Profit Civic Endowment',
      desc: 'A permanent constitutional covenant: 10% of all net profits are directly disbursed every 6 months to student scholarships and study kits, verified with offline handover videos and public receipts.',
      tag: 'PROFIT ENDOWMENT',
      termKey: 'escrow',
      href: '/impact',
      ctaText: 'Inspect Endowment',
    },
  ];

  const corePrinciples = [
    {
      num: 'I',
      title: 'Built by Youth for Sovereign Minds',
      desc: 'Engineered by youth, empowering thinkers, writers, creators, and active minds with senses and verifiable sources without gatekeeping.',
      icon: Users,
      termKey: 'truth-and-youth',
    },
    {
      num: 'II',
      title: 'Zero Surveillance Advertising',
      desc: 'We reject ad-tech surveillance, data brokerage, and rage-bait engagement algorithms. Your attention and intellect are never auctioned.',
      icon: Lock,
      termKey: 'zero-surveillance',
    },
    {
      num: 'III',
      title: 'Constitutional 10% Profit Endowment',
      desc: 'Executed every 6 months: 10% of profits fund student supplies, Model UN scholarships, and computer labs with offline video proof on ZEN.FLUX and socials.',
      icon: HeartHandshake,
      termKey: 'escrow',
    },
    {
      num: 'IV',
      title: 'Cryptographic Sovereign Identity',
      desc: 'Zero-knowledge credentials and dual-key security guarantee your contributions, resolutions, and articles remain permanently immutable.',
      icon: Shield,
      termKey: 'sovereignty',
    },
  ];

  const roadmapPhases = [
    {
      phase: 'PHASE 01',
      period: 'Q1–Q2 2026',
      title: 'Genesis Core & Sovereign Matrix',
      status: '85% COMPLETED',
      progressPercent: 85,
      completedItems: [
        'Model UN Live Committee Chamber with real-time speaker queue & GSL timer',
        'Dual-Key Sovereign Passport & cryptographic QR verification engine',
        'ZEN.PULSE civic feed with YouTube Music integration & custom waveform trimmer',
        'Cashfree PG payment matrix & instant pass ticketing with dynamic seats',
        'Sovereign Executive Council (Founder Yuveer & Co-Founders Khushi R B & Aarush Vijayivargiya) verified roster',
        'International Press Bureau (ZEN.FLUX video dispatch & article reader)',
      ],
      inProgressItems: [
        'WebRTC real-time Mesh Video Call rooms with speaker spotlights & roll-call HUD',
        'Dynamic Google Sheets & webhook bidirectional sync for real-time delegate check-in',
      ],
    },
    {
      phase: 'PHASE 02',
      period: 'Q3–Q4 2026',
      title: 'Inter-Varsity Assembly & Policy Engine',
      status: 'IN PROGRESS • 30%',
      progressPercent: 30,
      completedItems: [
        'ZEN.DOCS structured document studio & draft resolution formatter architecture',
        'Constitutional 10% Profit Endowment escrow calculation ledger model',
      ],
      inProgressItems: [
        'Multi-chamber crisis matrix simulations with live presidential directives',
        'Peer-reviewed citation checking algorithm & academic bibliography verification',
        'Diplomatic Dossier export (PDF/DOCX) for college applications & fellowships',
      ],
    },
    {
      phase: 'PHASE 03',
      period: '2027–2028',
      title: 'Global Multilateral Youth Accord',
      status: 'EXPANSION ROADMAP',
      progressPercent: 5,
      completedItems: [
        'Decentralized governance manifesto & open assembly constitution codified',
      ],
      inProgressItems: [
        'First ₹50,000 public school distribution threshold target (Rajasthan & Odisha)',
        'Pan-Global Youth Policy Treaty presented to international multilateral summits',
        'Autonomous Civic Escrow smart contracts on decentralized public ledger',
        'Global Press Syndicate & collegiate investigative bureaus',
        'Rural Public School Labs equipped, solar-powered & permanently online',
      ],
    },
  ];

  return (
    <div className="min-h-screen ultra-midnight text-[#F4F2ED] overflow-x-clip ultra-ui">
      <Navbar />

      <main>
        {/* 1. INSTITUTIONAL HERO (Midnight) */}
        <section className="ultra-midnight ultra-blueprint-dark pt-32 sm:pt-40 pb-20 sm:pb-28 px-6 sm:px-10 lg:px-16 border-b border-[rgba(191,198,208,0.16)]">
          <div className="max-w-[1440px] mx-auto space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-4 ultra-meta text-[10px] uppercase tracking-[0.26em] text-[#4169E1]">
              <span>Foundational Architecture &bull; Genesis 2026</span>
              <span className="text-[#A4ADBA]">By Youth. For Youth.</span>
            </div>

            <h1 className="ultra-display font-bold text-[clamp(2.8rem,8.4vw,7.4rem)] text-[#F4F2ED] leading-[0.9] max-w-6xl">
              We were never
              <span className="block ultra-editorial italic font-normal text-[#BFC6D0] mt-1">
                waiting for permission.
              </span>
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-[rgba(191,198,208,0.16)] items-end">
              <p className="lg:col-span-8 text-base sm:text-lg text-[#A4ADBA] leading-relaxed max-w-3xl">
                Zenvitra was built on a fundamental conviction:{' '}
                <strong className="text-[#F4F2ED] font-semibold">the future belongs to those who will inhabit it.</strong>{' '}
                We are a{' '}
                <InteractiveWordHover termKey="youth">
                  <span className="text-[#F4F2ED] underline decoration-[#4169E1] underline-offset-4 cursor-pointer">
                    youth-engineered sovereign ecosystem
                  </span>
                </InteractiveWordHover>{' '}
                documenting debates,{' '}
                <InteractiveWordHover termKey="proof-of-citation">
                  <span className="text-[#F4F2ED] underline decoration-[#BFC6D0]/60 underline-offset-4 cursor-pointer">
                    open-source policy drafts
                  </span>
                </InteractiveWordHover>
                , independent journalism, and{' '}
                <InteractiveWordHover termKey="escrow">
                  <span className="text-[#F4F2ED] underline decoration-[#4169E1] underline-offset-4 cursor-pointer">
                    direct civic impact
                  </span>
                </InteractiveWordHover>{' '}
                without corporate gatekeepers.
              </p>
              <div className="lg:col-span-4 flex lg:justify-end">
                <EnterZenvitraButton />
              </div>
            </div>
          </div>
        </section>

        {/* 2. FOUR CHAMBERS (Ivory Architectural Matrix) */}
        <section className="ultra-ivory px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-b border-[rgba(11,16,29,0.16)]">
          <div className="max-w-[1440px] mx-auto space-y-12">
            <div className="space-y-2 pb-6 border-b border-[rgba(11,16,29,0.2)]">
              <span className="ultra-meta text-[10px] uppercase tracking-[0.26em] text-[#4169E1] font-semibold">
                The Quadrant Architecture
              </span>
              <h2 className="ultra-display text-3xl sm:text-5xl font-bold text-[#0B101D]">
                4 Chambers of{' '}
                <InteractiveWordHover termKey="sovereignty">
                  <span className="ultra-editorial italic font-normal text-[#4169E1] cursor-pointer">
                    Sovereign Youth Agency
                  </span>
                </InteractiveWordHover>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[rgba(11,16,29,0.18)]">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.num}
                    className="border-r border-b border-[rgba(11,16,29,0.18)] p-8 sm:p-10 flex flex-col justify-between space-y-8 bg-[#F4F2ED] hover:bg-[#EAE6DF] transition-colors"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between ultra-meta text-[10px] uppercase tracking-[0.22em]">
                        <span className="text-[#4169E1] font-bold">{pillar.tag} &bull; {pillar.num}</span>
                        <Icon className="w-5 h-5 text-[#0B101D]" />
                      </div>
                      <h3 className="ultra-editorial italic text-2xl sm:text-3xl text-[#0B101D]">
                        <InteractiveWordHover termKey={pillar.termKey} side="top">
                          <span className="cursor-pointer hover:text-[#4169E1] transition-colors">
                            {pillar.title}
                          </span>
                        </InteractiveWordHover>
                      </h3>
                      <p className="text-sm text-[#363D4E] leading-relaxed">{pillar.desc}</p>
                    </div>
                    <Link
                      href={pillar.href}
                      className="ultra-link ultra-meta text-xs font-semibold uppercase tracking-[0.2em] text-[#0B101D] hover:text-[#4169E1] w-fit"
                    >
                      <span>{pillar.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. FOUR NON-NEGOTIABLE PRINCIPLES (Deep Navy) */}
        <section className="ultra-navy px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-b border-[rgba(191,198,208,0.16)]">
          <div className="max-w-[1440px] mx-auto space-y-12">
            <div className="space-y-2 pb-6 border-b border-[rgba(191,198,208,0.16)]">
              <span className="ultra-meta text-[10px] uppercase tracking-[0.26em] text-[#4169E1] font-semibold">
                The Sovereign Standard
              </span>
              <h2 className="ultra-display text-3xl sm:text-5xl font-bold text-[#F4F2ED]">
                Our Non-Negotiable Tenets
              </h2>
            </div>

            <div className="divide-y divide-[rgba(191,198,208,0.16)] border-b border-[rgba(191,198,208,0.16)]">
              {corePrinciples.map((p) => (
                <div key={p.num} className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-8 sm:py-10 items-baseline">
                  <span className="lg:col-span-1 ultra-editorial italic text-3xl text-[#4169E1]">{p.num}.</span>
                  <h3 className="lg:col-span-5 ultra-editorial italic text-2xl sm:text-3xl text-[#F4F2ED]">
                    <InteractiveWordHover termKey={p.termKey} side="top">
                      <span className="cursor-pointer hover:text-[#4169E1] transition-colors">{p.title}</span>
                    </InteractiveWordHover>
                  </h3>
                  <p className="lg:col-span-6 text-sm text-[#A4ADBA] leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. EXECUTION ROADMAP (Paper #EAE6DF) */}
        <section className="ultra-paper px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-b border-[rgba(11,16,29,0.18)]">
          <div className="max-w-[1440px] mx-auto space-y-14">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#0B101D] pb-5">
              <div>
                <span className="ultra-meta text-[10px] uppercase tracking-[0.26em] text-[#4169E1] font-semibold block">
                  Living Engineering Roadmap
                </span>
                <h2 className="ultra-display text-3xl sm:text-5xl font-bold text-[#0B101D] mt-1">
                  Execution Phases
                </h2>
              </div>
              <Link href="/vision" className="ultra-link ultra-meta text-xs uppercase tracking-[0.2em] text-[#0B101D] hover:text-[#4169E1]">
                <span>Full Vision</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="divide-y divide-[rgba(11,16,29,0.2)] border-b border-[rgba(11,16,29,0.2)]">
              {roadmapPhases.map((phase) => (
                <div key={phase.phase} className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12">
                  <div className="lg:col-span-4 space-y-3">
                    <span className="ultra-meta text-[11px] uppercase tracking-[0.22em] text-[#4169E1] font-bold block">
                      {phase.phase} &bull; {phase.period}
                    </span>
                    <h3 className="ultra-editorial italic text-3xl text-[#0B101D]">
                      {phase.title}
                    </h3>
                    <div className="w-full h-1.5 bg-[#0B101D]/15 overflow-hidden">
                      <div className="h-full bg-[#4169E1]" style={{ width: `${phase.progressPercent}%` }} />
                    </div>
                    <span className="ultra-meta text-[10px] uppercase tracking-[0.2em] text-[#4B5364] block">
                      {phase.status}
                    </span>
                  </div>

                  <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <span className="ultra-meta text-[10px] uppercase tracking-[0.2em] text-[#0B101D] font-bold block">
                        Completed
                      </span>
                      <ul className="space-y-2 text-sm text-[#363D4E]">
                        {phase.completedItems.map((item) => (
                          <li key={item} className="border-l border-[#4169E1] pl-3 leading-snug">{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-3">
                      <span className="ultra-meta text-[10px] uppercase tracking-[0.2em] text-[#4B5364] font-bold block">
                        In Progress / Planned
                      </span>
                      <ul className="space-y-2 text-sm text-[#4B5364]">
                        {phase.inProgressItems.map((item) => (
                          <li key={item} className="border-l border-[#0B101D]/25 pl-3 leading-snug">{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
