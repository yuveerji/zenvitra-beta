'use client';

import React from 'react';

interface HeroScrollIndicatorProps {
  targetId?: string;
}

/**
 * Minimalist right-side scroll indicator reconstructed cleanly with CSS + crisp SVG:
 * thin vertical hairline (≈167px @ 1672px) + 36px hollow circle + downward arrow.
 */
export function HeroScrollIndicator({ targetId = 'manifesto-intro' }: HeroScrollIndicatorProps) {
  const handleClick = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scroll to next section"
      className="zhero-scroll-btn"
    >
      <span className="zhero-scroll-line" aria-hidden="true" />
      <svg
        viewBox="0 0 36 36"
        className="zhero-scroll-circle"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="18"
          cy="18"
          r="17"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeOpacity="0.82"
        />
        <g className="zhero-scroll-arrow">
          <line
            x1="18"
            y1="11.5"
            x2="18"
            y2="23.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <polyline
            points="13.5,19.2 18,23.8 22.5,19.2"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </button>
  );
}
