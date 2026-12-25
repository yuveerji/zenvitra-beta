'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export interface CharterVerticalItem {
  index: string;
  title: string;
  label: string;
  desc: string;
  href: string;
  action: string;
}

const DEFAULT_VERTICALS: CharterVerticalItem[] = [
  {
    index: '01',
    title: 'Community',
    label: 'Global Assembly',
    desc: 'Connect with thinkers, creators, and ambitious youth worldwide in a chronological network free from engagement-bait algorithms.',
    href: '/pulse',
    action: 'Enter Pulse',
  },
  {
    index: '02',
    title: 'Open Forum',
    label: 'Deliberation',
    desc: 'Write. Speak. Debate. Decide. Long-form civic discussions preserved as public memory rather than vanishing into hourly outrage.',
    href: '/discussions',
    action: 'Read Debates',
  },
  {
    index: '03',
    title: 'Events & Summits',
    label: 'Live Chambers',
    desc: 'Model UNs, youth parliaments, conferences, and open gatherings backed by verifiable QR entry and live parliamentary dais controls.',
    href: '/events',
    action: 'View Summits',
  },
  {
    index: '04',
    title: 'Leadership',
    label: 'Secretariat',
    desc: 'Develop diplomatic craft, lead committees, build verifiable portfolios, and earn permanent accreditation on the global circuit.',
    href: '/cv',
    action: 'Open MUN CV',
  },
  {
    index: '05',
    title: 'Innovation',
    label: 'Policy & Drafts',
    desc: 'Turn raw arguments into structured resolutions, policy briefs, treaties, and collaborative public solutions built in the open.',
    href: '/solutions',
    action: 'Explore Vault',
  },
  {
    index: '06',
    title: 'Social Good',
    label: '10% Endowment',
    desc: 'A hardcoded constitutional mandate directing 10% of all net profits every 6 months to student scholarships, school labs, and civic kits.',
    href: '/impact',
    action: 'Inspect Ledger',
  },
];

function VerticalSigil({ index }: { index: number }) {
  // Unique geometric hairline drawing per vertical — zero generic icons
  const stroke = '#0B0B0A';
  const accent = '#B83220';

  switch (index) {
    case 0: // Community — overlapping sovereign nodes
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28" fill="none" aria-hidden="true">
          <circle cx="62" cy="60" r="36" stroke={stroke} strokeWidth="0.9" />
          <circle cx="118" cy="60" r="36" stroke={stroke} strokeWidth="0.9" />
          <circle cx="90" cy="60" r="14" stroke={accent} strokeWidth="1.2" />
          <line x1="16" y1="60" x2="164" y2="60" stroke={stroke} strokeWidth="0.5" strokeDasharray="3 4" />
        </svg>
      );
    case 1: // Open Forum — semicircular chamber
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28" fill="none" aria-hidden="true">
          <path d="M22 98 A68 68 0 0 1 158 98" stroke={stroke} strokeWidth="0.9" />
          <path d="M44 98 A46 46 0 0 1 136 98" stroke={stroke} strokeWidth="0.9" />
          <path d="M66 98 A24 24 0 0 1 114 98" stroke={accent} strokeWidth="1.2" />
          <line x1="16" y1="98" x2="164" y2="98" stroke={stroke} strokeWidth="0.9" />
          <circle cx="90" cy="98" r="3" fill={accent} />
        </svg>
      );
    case 2: // Events & Summits — intersecting meridian frames
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28" fill="none" aria-hidden="true">
          <rect x="28" y="20" width="84" height="80" stroke={stroke} strokeWidth="0.9" />
          <rect x="68" y="20" width="84" height="80" stroke={accent} strokeWidth="1" />
          <line x1="28" y1="60" x2="152" y2="60" stroke={stroke} strokeWidth="0.5" strokeDasharray="2 5" />
          <line x1="90" y1="10" x2="90" y2="110" stroke={stroke} strokeWidth="0.5" />
        </svg>
      );
    case 3: // Leadership — ascending plumb axis
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28" fill="none" aria-hidden="true">
          <line x1="90" y1="10" x2="90" y2="110" stroke={accent} strokeWidth="1.2" />
          <polygon points="90,18 128,96 52,96" stroke={stroke} strokeWidth="0.9" />
          <line x1="36" y1="74" x2="144" y2="74" stroke={stroke} strokeWidth="0.6" />
          <circle cx="90" cy="18" r="3" fill={accent} />
        </svg>
      );
    case 4: // Innovation — drafting grid / blueprint diagonal
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28" fill="none" aria-hidden="true">
          <rect x="30" y="18" width="120" height="84" stroke={stroke} strokeWidth="0.8" />
          <line x1="30" y1="102" x2="150" y2="18" stroke={accent} strokeWidth="1.2" />
          <line x1="30" y1="46" x2="150" y2="46" stroke={stroke} strokeWidth="0.5" />
          <line x1="30" y1="74" x2="150" y2="74" stroke={stroke} strokeWidth="0.5" />
          <line x1="70" y1="18" x2="70" y2="102" stroke={stroke} strokeWidth="0.5" />
          <line x1="110" y1="18" x2="110" y2="102" stroke={stroke} strokeWidth="0.5" />
        </svg>
      );
    default: // Social Good — balanced constitutional scale
      return (
        <svg viewBox="0 0 180 120" className="w-full h-28" fill="none" aria-hidden="true">
          <line x1="90" y1="18" x2="90" y2="102" stroke={stroke} strokeWidth="0.9" />
          <line x1="36" y1="36" x2="144" y2="36" stroke={accent} strokeWidth="1.2" />
          <path d="M24 72 L36 36 L48 72 Z" stroke={stroke} strokeWidth="0.8" />
          <path d="M132 72 L144 36 L156 72 Z" stroke={stroke} strokeWidth="0.8" />
          <line x1="68" y1="102" x2="112" y2="102" stroke={stroke} strokeWidth="1" />
        </svg>
      );
  }
}

export function CharterVerticalsLedger({
  getHref = (h) => h,
}: {
  getHref?: (href: string) => string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = DEFAULT_VERTICALS[activeIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-[rgba(11,11,10,0.2)]">
      {/* Left: Full-width Interactive Table-of-Contents Index */}
      <div className="lg:col-span-7 divide-y divide-[rgba(11,11,10,0.16)] border-b lg:border-b-0 lg:border-r border-[rgba(11,11,10,0.2)]">
        {DEFAULT_VERTICALS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.index}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className={`w-full text-left py-6 sm:py-7 px-2 sm:px-5 flex items-baseline justify-between gap-4 transition-colors duration-300 cursor-pointer group ${
                isActive ? 'bg-[#0B0B0A] text-[#F2EFE9]' : 'hover:bg-[#E7E2D9] text-[#0B0B0A]'
              }`}
            >
              <div className="flex items-baseline gap-5 sm:gap-8 min-w-0">
                <span
                  className={`charter-mono text-[11px] tracking-[0.2em] shrink-0 transition-colors ${
                    isActive ? 'text-[#B83220]' : 'text-[#4F4C45]'
                  }`}
                >
                  {item.index}
                </span>
                <span className="charter-display text-2xl sm:text-4xl font-semibold tracking-tight truncate">
                  {item.title}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span
                  className={`hidden sm:inline charter-mono text-[10px] uppercase tracking-[0.2em] ${
                    isActive ? 'text-[#F2EFE9]/70' : 'text-[#4F4C45]'
                  }`}
                >
                  {item.label}
                </span>
                <ArrowUpRight
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isActive ? 'text-[#B83220] translate-x-0.5 -translate-y-0.5' : 'text-[#0B0B0A]/40'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: Sticky Editorial Preview Plate */}
      <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#EAE5DC] border-b border-[rgba(11,11,10,0.2)]">
        <div className="flex items-center justify-between charter-mono text-[10px] uppercase tracking-[0.22em] text-[#4F4C45]">
          <span>ACTIVE VERTICAL</span>
          <span className="text-[#B83220] font-bold">NO. {active.index} / 06</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.19, 1, 0.22, 1] }}
            className="my-8 space-y-6"
          >
            <div className="border-y border-[rgba(11,11,10,0.14)] py-5">
              <VerticalSigil index={activeIndex} />
            </div>

            <div className="space-y-3">
              <h3 className="charter-serif italic text-3xl sm:text-4xl text-[#0B0B0A] leading-tight">
                {active.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#3E3B35] leading-relaxed max-w-md font-sans">
                {active.desc}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="pt-4 border-t border-[rgba(11,11,10,0.16)] flex items-center justify-between">
          <span className="charter-mono text-[10px] uppercase tracking-[0.2em] text-[#4F4C45]">
            {active.label}
          </span>
          <Link
            href={getHref(active.href)}
            className="charter-link charter-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0B0B0A] hover:text-[#B83220] transition-colors"
          >
            <span>{active.action}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
