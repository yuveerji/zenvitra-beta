'use client';

import React from 'react';

/**
 * Real, selectable semantic HTML typography calibrated to the 1672 × 941 reference:
 * - Main wordmark: ZENVITRA
 * - Tagline: BY YOUTH. FOR YOUTH.
 * - Bottom-left two-line statement: THE NEXT GENERATION / BUILDS HERE.
 */
export function HeroTypography() {
  return (
    <>
      <h1 className="zhero-wordmark">ZENVITRA</h1>

      <p className="zhero-tagline">
        BY&nbsp;&nbsp;YOUTH.&nbsp;FOR&nbsp;YOUTH.
      </p>

      <p className="zhero-bottom-left">
        <span>The next generation</span>
        <span>builds here.</span>
      </p>
    </>
  );
}
