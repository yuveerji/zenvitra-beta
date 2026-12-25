'use client';

import React from 'react';
import Link from 'next/link';

/**
 * Top-left untouched official ZENVITRA silver Z emblem (reuses existing project asset)
 * + Top-right understated editorial micro-navigation ("IDEAS / DIALOGUE / IMPACT").
 */
export function HeroNavigation() {
  return (
    <>
      <Link
        href="/"
        aria-label="ZENVITRA Home"
        className="zhero-emblem"
      >
        <img
          src="/assets/logo-new.png"
          alt="ZENVITRA"
          className="brand-logo-img"
          draggable={false}
        />
      </Link>

      <nav
        aria-label="Hero editorial sections"
        className="zhero-micronav"
      >
        <Link href="/discussions">Ideas</Link>
        <span className="zhero-micronav-sep" aria-hidden="true">/</span>
        <Link href="/manifesto">Dialogue</Link>
        <span className="zhero-micronav-sep" aria-hidden="true">/</span>
        <Link href="/impact">Impact</Link>
      </nav>
    </>
  );
}
