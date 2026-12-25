'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { InteractiveWordHover } from '@/components/home/InteractiveWordHover';

export default function VisionPage() {
  const visionEpochs = [
    {
      index: '01',
      epoch: 'PHASE I // GENESIS (2026)',
      heading: 'Sovereign Core & Pulse Deployment',
      termKey: 'pulse-protocol',
      description:
        'Establishing the zero-tracker social architecture (ZEN.PULSE), the independent journalistic dispatch wire (ZEN.PRESS), and launching the public 10% grant allocation ledger.',
      status: 'Active',
    },
    {
      index: '02',
      epoch: 'PHASE II // SCALING (2026 – 2027)',
      heading: 'Pan-National Summit Operating System',
      termKey: 'assembly-os',
      description:
        'Digitizing student diplomacy through the ZEN.EVENTS ecosystem, onboarding Model UN conferences, and upgrading government school smart labs across underserved regions.',
      status: 'Scheduled',
    },
    {
      index: '03',
      epoch: 'PHASE III // MATURITY (2027+)',
      heading: 'Global Autonomous Youth Parliament',
      termKey: 'sovereignty',
      description:
        'Creating a decentralized, verifiable global youth legislative chamber producing open policy research, whitepapers, and documented humanitarian initiatives.',
      status: 'Horizon',
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text-primary)] overflow-x-clip ultra-ui flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        {/* Opening Masthead */}
        <section className="pt-32 sm:pt-40 pb-20 sm:pb-28 px-6 sm:px-10 lg:px-16 border-b border-[var(--color-border)] bg-[var(--color-bg)]">
          <div className="max-w-[1440px] mx-auto space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--color-border)] ultra-meta text-[10px] sm:text-[11px] uppercase tracking-[0.26em]">
              <span className="text-[var(--color-accent)] font-semibold">The Long-Term Horizon</span>
              <span className="text-[var(--color-text-muted)]">Roadmap 2026 — 2028+</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-8">
                <h1 className="ultra-display font-bold text-[clamp(2.8rem,7.6vw,6.8rem)] leading-[0.92] text-[var(--color-text-primary)]">
                  A{' '}
                  <InteractiveWordHover termKey="sovereignty">
                    <span className="underline decoration-[var(--color-accent)] decoration-2 underline-offset-8 cursor-pointer">
                      sovereign world
                    </span>
                  </InteractiveWordHover>
                  <span className="block ultra-editorial italic font-normal text-[var(--color-text-secondary)] mt-2">
                    where ideas matter.
                  </span>
                </h1>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                  We envision a digital and physical future where{' '}
                  <InteractiveWordHover termKey="youth">
                    <span className="text-[var(--color-text-primary)] font-medium underline decoration-[var(--color-accent)] underline-offset-4 cursor-pointer">
                      young voices govern their own platforms
                    </span>
                  </InteractiveWordHover>
                  , uncompromised by{' '}
                  <InteractiveWordHover termKey="zero-surveillance">
                    <span className="text-[var(--color-text-primary)] font-medium underline decoration-[var(--color-border-strong)] underline-offset-4 cursor-pointer">
                      engagement monetization algorithms
                    </span>
                  </InteractiveWordHover>
                  , and equipped to enact{' '}
                  <InteractiveWordHover termKey="meaningful-change">
                    <span className="text-[var(--color-text-primary)] font-medium underline decoration-[var(--color-border-strong)] underline-offset-4 cursor-pointer">
                      real global change
                    </span>
                  </InteractiveWordHover>
                  .
                </p>
                <div className="flex flex-wrap gap-6 pt-2">
                  <Link
                    href="/manifesto"
                    className="ultra-link ultra-meta text-xs uppercase tracking-[0.2em] text-[var(--color-text-primary)] hover:text-[var(--color-accent)]"
                  >
                    <span>Read Manifesto</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/mission"
                    className="ultra-link ultra-meta text-xs uppercase tracking-[0.2em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                  >
                    <span>Mission</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Strategic Epochs Ledger */}
        <section className="px-6 sm:px-10 lg:px-16 py-24 sm:py-32 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <div className="max-w-[1440px] mx-auto space-y-14">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border-strong)] pb-5">
              <h2 className="ultra-display text-3xl sm:text-5xl font-bold text-[var(--color-text-primary)]">
                Strategic Roadmap
              </h2>
              <span className="ultra-meta text-[11px] uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                Three Institutional Phases
              </span>
            </div>

            <div className="divide-y divide-[var(--color-border)] border-b border-[var(--color-border)]">
              {visionEpochs.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 py-10 sm:py-14 items-start"
                >
                  <div className="lg:col-span-2 flex lg:flex-col items-baseline justify-between gap-2">
                    <span className="ultra-editorial italic text-5xl sm:text-6xl text-[var(--color-accent)] leading-none">
                      {item.index}
                    </span>
                    <span className="ultra-meta text-[10px] uppercase tracking-[0.22em] border border-[var(--color-border)] px-2.5 py-1 text-[var(--color-text-secondary)]">
                      {item.status}
                    </span>
                  </div>

                  <div className="lg:col-span-4 space-y-2">
                    <span className="ultra-meta text-[10px] uppercase tracking-[0.22em] text-[var(--color-accent)] font-semibold block">
                      {item.epoch}
                    </span>
                    <h3 className="ultra-display font-bold text-2xl sm:text-3xl text-[var(--color-text-primary)] leading-tight">
                      <InteractiveWordHover termKey={item.termKey}>
                        <span className="underline decoration-[var(--color-border-strong)] underline-offset-4 hover:decoration-[var(--color-accent)] cursor-pointer transition-colors">
                          {item.heading}
                        </span>
                      </InteractiveWordHover>
                    </h3>
                  </div>

                  <p className="lg:col-span-6 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing Editorial Quote */}
        <section className="px-6 sm:px-10 lg:px-16 py-28 sm:py-36 bg-[var(--color-bg-secondary)]">
          <div className="max-w-[1100px] mx-auto space-y-8 border-l-2 border-[var(--color-accent)] pl-8 sm:pl-12">
            <blockquote className="ultra-editorial italic text-2xl sm:text-4xl lg:text-5xl text-[var(--color-text-primary)] leading-tight">
              &ldquo;When you remove the noise of engagement algorithms, what remains is the pure intellect, discipline, and collaborative genius of the youth.&rdquo;
            </blockquote>
            <div className="flex flex-wrap items-center justify-between gap-6 pt-4">
              <span className="ultra-meta text-[11px] uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                &mdash; The Genesis Council, Zenvitra
              </span>
              <Link
                href="/about"
                className="px-7 py-4 bg-[var(--color-text-primary)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-[#F4F2ED] transition-colors ultra-meta text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center gap-2.5"
              >
                <span>About the Institution</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
