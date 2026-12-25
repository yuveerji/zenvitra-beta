'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Flame } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { EnterZenvitraButton } from '@/components/ui/EnterZenvitraButton';
import { InteractiveWordHover } from '@/components/home/InteractiveWordHover';

export default function ManifestoPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text-primary)] overflow-x-clip ultra-ui flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        {/* 1. MASTER STATEMENT */}
        <section className="pt-32 sm:pt-40 pb-20 sm:pb-28 px-6 sm:px-10 lg:px-16 border-b border-[var(--color-border)] bg-[var(--color-bg)]">
          <div className="max-w-[1440px] mx-auto space-y-12">
            <div className="flex items-center gap-4 pb-5 border-b border-[var(--color-border)]">
              <span className="ultra-meta text-[11px] uppercase tracking-[0.28em] text-[var(--color-accent)] font-semibold">
                The Declaration
              </span>
              <span className="h-px flex-1 bg-[var(--color-border)]" />
              <span className="ultra-meta text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                Public Record
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="ultra-display font-bold text-[clamp(3.2rem,9.2vw,8.4rem)] leading-[0.88] text-[var(--color-text-primary)] uppercase">
                We were
                <br />
                given
                <br />
                opinions.
              </h1>
              <h2 className="ultra-editorial italic font-normal text-[clamp(2.6rem,7vw,6.2rem)] text-[var(--color-text-secondary)] leading-[0.94]">
                Not enough platforms.
              </h2>
            </div>

            <div className="pt-10 border-t border-[var(--color-border-strong)] grid grid-cols-1 lg:grid-cols-12 gap-8 text-sm sm:text-base leading-relaxed">
              <div className="lg:col-span-4 ultra-meta text-xs uppercase tracking-[0.14em] text-[var(--color-text-primary)] leading-relaxed">
                Zenvitra exists because conversations shaping the future deserve{' '}
                <InteractiveWordHover termKey="truth-and-youth">
                  <span className="underline decoration-[var(--color-accent)] underline-offset-4 cursor-pointer">
                    youth participation
                  </span>
                </InteractiveWordHover>
                .
              </div>
              <div className="lg:col-span-4 space-y-3 text-[var(--color-text-secondary)]">
                <p>
                  Most platforms reward outrage, polarization, and{' '}
                  <InteractiveWordHover termKey="surveillance-algorithms">
                    <span className="text-[var(--color-text-primary)] underline decoration-[var(--color-border-strong)] underline-offset-4 cursor-pointer">
                      algorithmic noise
                    </span>
                  </InteractiveWordHover>
                  .
                </p>
                <p>Nuanced discussions are buried beneath performance and engagement cycles.</p>
              </div>
              <div className="lg:col-span-4 text-[var(--color-text-secondary)]">
                Zenvitra was built to preserve{' '}
                <InteractiveWordHover termKey="meaningful-change">
                  <span className="text-[var(--color-text-primary)] font-medium underline decoration-[var(--color-accent)] underline-offset-4 cursor-pointer">
                    meaningful change
                  </span>
                </InteractiveWordHover>{' '}
                through open dialogue, documentation, and permanent public memory.
              </div>
            </div>
          </div>
        </section>

        {/* 2. WHY WE EXIST */}
        <section className="px-6 sm:px-10 lg:px-16 py-24 sm:py-32 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <div className="max-w-[1440px] mx-auto space-y-12">
            <div className="space-y-3 max-w-4xl">
              <span className="ultra-meta text-[11px] uppercase tracking-[0.26em] text-[var(--color-accent)] font-semibold block">
                01 / Why We Exist
              </span>
              <h2 className="ultra-display font-bold text-[clamp(2.2rem,5.4vw,4.8rem)] text-[var(--color-text-primary)] leading-[0.96]">
                The internet gave everyone a voice.
                <span className="block ultra-editorial italic font-normal text-[var(--color-text-secondary)] mt-2">
                  Not enough space to think.
                </span>
              </h2>
            </div>

            <div className="max-w-3xl space-y-5 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                Modern discourse rewards speed, outrage, polarization, and performance. Thoughtful participation is buried beneath algorithms optimized for engagement, reactions, and attention cycles.
              </p>
              <p>
                <InteractiveWordHover termKey="youth">
                  <span className="text-[var(--color-text-primary)] font-medium underline decoration-[var(--color-accent)] underline-offset-4 cursor-pointer">
                    Young people
                  </span>
                </InteractiveWordHover>{' '}
                are constantly asked to inherit the future while being excluded from shaping conversations around it.
              </p>
              <p className="text-[var(--color-text-primary)] font-medium">
                We did not build Zenvitra to become another platform competing for attention. We built it to preserve{' '}
                <InteractiveWordHover termKey="meaningful-change">
                  <span className="underline decoration-[var(--color-accent)] underline-offset-4 cursor-pointer">
                    meaningful participation
                  </span>
                </InteractiveWordHover>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--color-border)] border-y border-[var(--color-border-strong)]">
              {[
                { num: '01', tag: 'Forum', title: 'Discussions', desc: 'Open discussions that encourage nuance, disagreement, participation, and critical thought.' },
                { num: '02', tag: 'Archive', title: 'Documentation', desc: 'Public archives preserving discussions, resolutions, articles, and civic participation as permanent records.' },
                { num: '03', tag: 'Civic', title: 'Participation', desc: 'A platform where youth participation becomes visible, documented, collaborative, and publicly accessible.' },
              ].map((p) => (
                <div key={p.num} className="py-8 md:px-8 first:md:pl-0 last:md:pr-0 space-y-2.5">
                  <span className="ultra-meta text-[10px] uppercase tracking-[0.22em] text-[var(--color-accent)] font-semibold">
                    {p.num} // {p.tag}
                  </span>
                  <h3 className="ultra-editorial italic text-3xl text-[var(--color-text-primary)]">{p.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. THE PROBLEM */}
        <section className="px-6 sm:px-10 lg:px-16 py-24 sm:py-32 bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)]">
          <div className="max-w-[1440px] mx-auto space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[var(--color-border-strong)] pb-8">
              <div className="lg:col-span-8 space-y-3">
                <span className="ultra-meta text-[11px] uppercase tracking-[0.26em] text-[var(--color-accent)] font-semibold block">
                  02 / The Problem
                </span>
                <h2 className="ultra-display font-bold text-[clamp(2.2rem,5vw,4.5rem)] text-[var(--color-text-primary)] leading-[0.96]">
                  Everyone talks about the future.
                  <span className="block ultra-editorial italic font-normal text-[var(--color-text-secondary)] mt-1">
                    Very few build it publicly.
                  </span>
                </h2>
              </div>
              <p className="lg:col-span-4 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                Public discourse today is fragmented into trends, outrage cycles, political branding, and short-form reactions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {[
                { label: 'Algorithms', desc: 'Most online systems reward speed, outrage, virality, and emotional reaction over depth and nuance.' },
                { label: 'Institutions', desc: 'Young people are expected to inherit political, cultural, and economic systems while remaining excluded from shaping them.' },
                { label: 'Participation', desc: 'Participation should not disappear after conferences, discussions, debates, or temporary online trends.' },
              ].map((item, i) => (
                <div key={item.label} className="space-y-3 border-t border-[var(--color-border-strong)] pt-5">
                  <span className="ultra-meta text-[10px] uppercase tracking-[0.22em] text-[var(--color-accent)] font-semibold">
                    0{i + 1} / {item.label}
                  </span>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. THE COCKROACH PHILOSOPHY */}
        <section className="px-6 sm:px-10 lg:px-16 py-24 sm:py-32 bg-[var(--color-surface-deep)] border-b border-[var(--color-border)]">
          <div className="max-w-[1160px] mx-auto space-y-10">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 ultra-meta text-[10px] uppercase tracking-[0.26em] text-[var(--color-accent)] font-semibold">
                <Flame className="w-3.5 h-3.5" />
                <span>03 / The Cockroach Philosophy</span>
              </span>
              <h2 className="ultra-display font-bold text-[clamp(2rem,5vw,4.6rem)] text-[var(--color-text-primary)] leading-[0.95]">
                They call it resilience when institutions do it.
                <span className="block ultra-editorial italic font-normal text-[var(--color-accent)] mt-2">
                  They call it a problem when youth does.
                </span>
              </h2>
            </div>

            <div className="border-l-2 border-[var(--color-accent)] pl-6 sm:pl-10 py-2 space-y-3 ultra-meta text-sm text-[var(--color-text-primary)]">
              <p className="font-bold">Why the cockroach?</p>
              <p>Because cockroaches survive systems designed to eliminate them.</p>
              <p>Because they adapt. Because they persist. Because they refuse to disappear.</p>
              <p className="text-[var(--color-text-secondary)]">
                Because no matter how many times they are ignored, pushed away, stepped on, mocked, dismissed, or treated as insignificant — <strong className="text-[var(--color-text-primary)]">they return.</strong>
              </p>
            </div>

            <div className="max-w-3xl space-y-5 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
              <p className="ultra-editorial italic text-2xl text-[var(--color-text-primary)]">
                This is not branding. This is symbolism.
              </p>
              <p>
                Young people are constantly told they are &ldquo;the future&rdquo; while being denied influence over the present. Institutions ask for participation only when it is convenient, marketable, or politically useful.
              </p>
              <p>
                The moment participation becomes disruptive, uncomfortable, independent, or difficult to control — it becomes unwanted.
              </p>
              <p>
                Entire systems are built to make people feel temporary. Conversations disappear. Movements dissolve. Attention shifts. Algorithms move on. Public memory becomes shorter every single year.
              </p>
              <p className="text-[var(--color-text-primary)] font-medium">
                The cockroach symbolizes the opposite of disappearance. It survives hostile environments. It survives neglect. It survives systems designed to erase it. And that is exactly why it matters to us.
              </p>
              <p>
                You can suppress participation. You can ignore a generation. You can reduce discourse into spectacle. But eventually, people build platforms of their own.
              </p>
            </div>
          </div>
        </section>

        {/* 5. PARTICIPATION WITHOUT PERMISSION */}
        <section className="px-6 sm:px-10 lg:px-16 py-24 sm:py-32 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <div className="max-w-[1440px] mx-auto space-y-12">
            <div className="space-y-3 max-w-4xl">
              <span className="ultra-meta text-[11px] uppercase tracking-[0.26em] text-[var(--color-accent)] font-semibold block">
                04 / Public Infrastructure
              </span>
              <h2 className="ultra-display font-bold text-[clamp(2.2rem,5vw,4.4rem)] text-[var(--color-text-primary)] leading-[0.96]">
                Participation should not require permission.
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-2xl leading-relaxed">
                Zenvitra is designed as public infrastructure for participation — not a closed institution, not a gatekept publication, not dependent on proximity or political convenience.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--color-border)] border-y border-[var(--color-border-strong)]">
              {[
                { num: '01', title: 'Discuss', desc: 'Participate in open conversations around politics, education, media, culture, governance, technology, and everyday life.' },
                { num: '02', title: 'Document', desc: 'Publish resolutions, articles, position papers, press releases, research, reports, and discussions as permanent public records.' },
                { num: '03', title: 'Contribute', desc: 'Zenvitra is not designed to speak for young people. It creates infrastructure where participation becomes visible.' },
              ].map((step) => (
                <div key={step.num} className="py-8 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3">
                  <span className="ultra-editorial italic text-4xl text-[var(--color-accent)]">{step.num}</span>
                  <h3 className="ultra-display font-bold text-2xl text-[var(--color-text-primary)]">{step.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CLOSING STATEMENT */}
        <section className="px-6 sm:px-10 lg:px-16 py-28 sm:py-36 bg-[var(--color-bg)]">
          <div className="max-w-[1440px] mx-auto space-y-10">
            <span className="ultra-meta text-[11px] uppercase tracking-[0.26em] text-[var(--color-accent)] font-semibold block">
              Closing Statement
            </span>
            <h2 className="ultra-display font-bold text-[clamp(2.4rem,6.4vw,5.8rem)] text-[var(--color-text-primary)] leading-[0.94] max-w-5xl">
              This is not the end of a conversation.
              <span className="block ultra-editorial italic font-normal text-[var(--color-text-secondary)] mt-2">
                It is the beginning of public memory.
              </span>
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
              Every resolution archived, every article published, every disagreement documented becomes evidence that participation existed. The goal is not to speak on behalf of a generation — it is to ensure a generation remains impossible to erase.
            </p>
            <div className="pt-8 border-t border-[var(--color-border-strong)] flex flex-wrap items-center justify-between gap-6">
              <EnterZenvitraButton />
              <div className="flex flex-wrap gap-6 ultra-meta text-xs uppercase tracking-[0.2em]">
                <Link href="/about" className="ultra-link text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
                  <span>About</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/constitution" className="ultra-link text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
                  <span>Constitution</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
