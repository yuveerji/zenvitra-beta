'use client';

import React from 'react';
import '@/styles/zenvitra-hero.css';
import { HeroNavigation } from './HeroNavigation';
import { HeroTypography } from './HeroTypography';
import { HeroScrollIndicator } from './HeroScrollIndicator';

interface ZenvitraHeroProps {
  scrollTargetId?: string;
  /** Optional future Three.js / particle / ambient lighting layer rendered between artwork and typography */
  fxLayer?: React.ReactNode;
}

/**
 * ZENVITRA Monumental Celestial Ruins Hero:
 * - Preserves the original artwork cleanly stripped of baked-in text (/images/zenvitra-hero-clean.webp)
 * - Reconstructs all 6 elements (Z emblem, ZENVITRA, tagline, micro-nav, bottom-left statement,
 *   scroll indicator) as independent, accessible, selectable HTML/CSS/SVG layers aligned to the
 *   exact 1672 × 941 reference coordinate space.
 * - Sits cleanly below the fixed 64px global Navbar so zero top edge is clipped.
 */
export function ZenvitraHero({ scrollTargetId = 'manifesto-intro', fxLayer }: ZenvitraHeroProps) {
  return (
    <section
      aria-label="ZENVITRA — Monumental Celestial Ruins"
      className="zhero-root force-dark"
    >
      <div className="zhero-stage">
        {/* Layer 0: Cleaned original artwork (90.27% bit-for-bit untouched pixels) */}
        <img
          src="/images/zenvitra-hero-clean.webp"
          alt="Monumental classical marble sculpture and celestial architectural ruins"
          width={1672}
          height={941}
          fetchPriority="high"
          decoding="sync"
          className="zhero-bg-img"
          draggable={false}
        />

        {/* Layer 1: Reserved slot for optional Three.js / atmospheric FX / dust particles */}
        {fxLayer ? <div className="zhero-fx-slot">{fxLayer}</div> : null}

        {/* Layer 2: Independent pixel-calibrated HTML/CSS/SVG typography & UI */}
        <div className="zhero-overlay">
          <HeroNavigation />
          <HeroTypography />
          <HeroScrollIndicator targetId={scrollTargetId} />
        </div>
      </div>
    </section>
  );
}
