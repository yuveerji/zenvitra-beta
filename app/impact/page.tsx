'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Sun, BookOpen, Users, HeartHandshake } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function ImpactPage() {
  const grantDeployments = [
    {
      index: '01',
      title: 'Rural School Digital & Solar Labs',
      location: 'India Focus',
      status: 'Cycle 1 Scheduled',
      metric: 'Next 6-Month Cycle Allocation',
      icon: Sun,
    },
    {
      index: '02',
      title: 'Youth Media & Open Press Fellowships',
      location: 'Pan-India & Global Cohort',
      status: 'Applications Open',
      metric: 'Direct Sovereign Stipends',
      icon: BookOpen,
    },
    {
      index: '03',
      title: 'Model UN & Global Summit Scholarships',
      location: 'Verified Need-Based Candidates',
      status: 'Escrow Allocated',
      metric: 'Fee Waivers & Travel Aid',
      icon: Users,
    },
    {
      index: '04',
      title: 'Civic Innovation & Hardware Grants',
      location: 'Open Grassroots Prototypes',
      status: 'Review in Progress',
      metric: 'Milestone Disbursals',
      icon: HeartHandshake,
    },
  ];

  return (
    <div className="min-h-screen ultra-midnight text-[#F4F2ED] overflow-x-clip ultra-ui">
      <Navbar />

      <main>
        {/* Opening Masthead (Midnight) */}
        <section className="ultra-midnight ultra-blueprint-dark pt-32 sm:pt-40 pb-20 sm:pb-28 px-6 sm:px-10 lg:px-16 border-b border-[rgba(191,198,208,0.16)]">
          <div className="max-w-[1440px] mx-auto space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-4 ultra-meta text-[10px] uppercase tracking-[0.26em] text-[#4169E1]">
              <span>Impact &amp; Transparency Ledger</span>
              <span className="text-[#A4ADBA]">Constitutional Endowment</span>
            </div>

            <h1 className="ultra-display font-bold text-[clamp(2.8rem,7.8vw,7rem)] text-[#F4F2ED] max-w-5xl leading-[0.92]">
              Participation should{' '}
              <span className="ultra-editorial italic font-normal text-[#BFC6D0]">
                mean something.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#A4ADBA] max-w-2xl leading-relaxed">
              Zenvitra commits <strong className="text-[#F4F2ED] font-semibold">10% of all net platform profits</strong> directly to students, rural school computer labs, and delegate scholarships — executed <strong className="text-[#F4F2ED] font-semibold">every 6 months</strong> with itemized purchase receipts and public documentation across <strong className="text-[#4169E1] font-semibold">ZEN.FLUX</strong> and official channels.
            </p>
          </div>
        </section>

        {/* Ratio Architecture (Ivory Contrast Band) */}
        <section className="ultra-ivory px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-b border-[rgba(11,16,29,0.16)]">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(11,16,29,0.18)] border-y border-[rgba(11,16,29,0.2)]">
            <div className="py-10 md:px-8 first:md:pl-0 space-y-2">
              <span className="ultra-meta text-[10px] uppercase tracking-[0.22em] text-[#4B5364]">
                Profit Endowment Ratio
              </span>
              <div className="ultra-display font-bold text-6xl sm:text-7xl text-[#0B101D]">
                10.0%
              </div>
              <p className="ultra-meta text-[11px] text-[#4169E1]">Net Platform Profits</p>
            </div>

            <div className="py-10 md:px-8 space-y-2">
              <span className="ultra-meta text-[10px] uppercase tracking-[0.22em] text-[#4B5364]">
                Distribution Cadence
              </span>
              <div className="ultra-display font-bold text-5xl sm:text-6xl text-[#0B101D]">
                6 Months
              </div>
              <p className="ultra-meta text-[11px] text-[#4B5364]">2 Public Cycles Per Year</p>
            </div>

            <div className="py-10 md:px-8 last:md:pr-0 space-y-2">
              <span className="ultra-meta text-[10px] uppercase tracking-[0.22em] text-[#4B5364]">
                Accountability Proof
              </span>
              <div className="ultra-display font-bold text-5xl sm:text-6xl text-[#0B101D]">
                ZEN.FLUX
              </div>
              <p className="ultra-meta text-[11px] text-[#4B5364]">Receipts &amp; Field Video Proof</p>
            </div>
          </div>

          <p className="max-w-3xl ultra-meta text-[11px] text-[#4B5364] mt-8 leading-relaxed">
            Transparency note: We publish zero fabricated beneficiary counts or unverified donation totals. Completed distributions will be logged here with itemized documentation once executed.
          </p>
        </section>

        {/* Grant Allocation Vectors (Deep Navy Horizontal Ledger) */}
        <section className="ultra-navy px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-b border-[rgba(191,198,208,0.16)]">
          <div className="max-w-[1440px] mx-auto space-y-12">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[rgba(191,198,208,0.18)]">
              <h2 className="ultra-display text-3xl sm:text-5xl font-bold text-[#F4F2ED]">
                Grant Allocation Vectors
              </h2>
              <span className="ultra-meta text-[10px] uppercase tracking-[0.24em] text-[#A4ADBA]">
                Constitutional Vectors
              </span>
            </div>

            <div className="divide-y divide-[rgba(191,198,208,0.16)] border-b border-[rgba(191,198,208,0.16)]">
              {grantDeployments.map((g) => {
                const Icon = g.icon;
                return (
                  <div
                    key={g.index}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-8 sm:py-10 items-baseline"
                  >
                    <div className="lg:col-span-1 ultra-editorial italic text-3xl text-[#4169E1]">
                      {g.index}
                    </div>
                    <div className="lg:col-span-5 flex items-center gap-4">
                      <Icon className="w-5 h-5 text-[#BFC6D0] shrink-0" />
                      <div>
                        <h3 className="ultra-editorial italic text-2xl text-[#F4F2ED]">{g.title}</h3>
                        <p className="ultra-meta text-[10px] uppercase tracking-[0.2em] text-[#A4ADBA] mt-1">
                          {g.location}
                        </p>
                      </div>
                    </div>
                    <div className="lg:col-span-3 ultra-meta text-xs text-[#BFC6D0]">
                      {g.metric}
                    </div>
                    <div className="lg:col-span-3 lg:text-right ultra-meta text-[10px] uppercase tracking-[0.22em] text-[#4169E1]">
                      {g.status}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing Action */}
        <section className="ultra-midnight px-6 sm:px-10 lg:px-16 py-24 sm:py-32 overflow-x-clip">
          <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 min-w-0">
              <span className="ultra-meta text-[10px] uppercase tracking-[0.26em] text-[#4169E1]">
                Apply or Contribute
              </span>
              <h2 className="ultra-display text-3xl sm:text-5xl font-bold text-[#F4F2ED]">
                Support or apply for{' '}
                <span className="ultra-editorial italic font-normal text-[#BFC6D0]">
                  a youth grant.
                </span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <Link
                href="/events?action=list"
                className="px-7 py-4 bg-[#F4F2ED] text-[#080D19] hover:bg-[#4169E1] hover:text-[#F4F2ED] transition-colors ultra-meta text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center gap-2.5"
              >
                <span>List Civic Summit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/constitution"
                className="ultra-link ultra-meta text-xs uppercase tracking-[0.2em] text-[#BFC6D0] hover:text-[#F4F2ED]"
              >
                <span>Read Constitution</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
