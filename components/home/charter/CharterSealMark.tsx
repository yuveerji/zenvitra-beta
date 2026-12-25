'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface CharterSealMarkProps {
  className?: string;
  strokeColor?: string;
  accentColor?: string;
  size?: number;
}

/**
 * Bespoke architectural SVG meridian / charter compass mark.
 * Represents ZENVITRA's civic axis, assembly arc, and constitutional permanence.
 * Zero gradients, zero neon glow — pure hairline vector draftsmanship.
 */
export function CharterSealMark({
  className = '',
  strokeColor = 'rgba(11, 11, 10, 0.22)',
  accentColor = '#B83220',
  size = 320,
}: CharterSealMarkProps) {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 68]);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ rotate }}
      className={className}
      aria-hidden="true"
    >
      {/* Outer hairline ring */}
      <circle cx="160" cy="160" r="148" stroke={strokeColor} strokeWidth="0.75" />
      <circle
        cx="160"
        cy="160"
        r="134"
        stroke={strokeColor}
        strokeWidth="0.6"
        strokeDasharray="2 6"
      />

      {/* Cardinal architectural crosshairs */}
      <line x1="160" y1="6" x2="160" y2="314" stroke={strokeColor} strokeWidth="0.6" />
      <line x1="6" y1="160" x2="314" y2="160" stroke={strokeColor} strokeWidth="0.6" />

      {/* Diagonal assembly axis */}
      <line x1="56" y1="56" x2="264" y2="264" stroke={strokeColor} strokeWidth="0.45" />
      <line x1="264" y1="56" x2="56" y2="264" stroke={strokeColor} strokeWidth="0.45" />

      {/* Parliamentary concentric arcs */}
      <path
        d="M 80 160 A 80 80 0 0 1 240 160"
        stroke={strokeColor}
        strokeWidth="1"
      />
      <path
        d="M 104 160 A 56 56 0 0 1 216 160"
        stroke={strokeColor}
        strokeWidth="0.8"
      />
      <path
        d="M 128 160 A 32 32 0 0 1 192 160"
        stroke={accentColor}
        strokeWidth="1.2"
      />

      {/* Degree tick marks on upper hemisphere */}
      {[...Array(24)].map((_, i) => {
        const angle = (i * 15 * Math.PI) / 180;
        const r1 = i % 6 === 0 ? 136 : 142;
        const r2 = 148;
        const x1 = 160 + r1 * Math.cos(angle);
        const y1 = 160 + r1 * Math.sin(angle);
        const x2 = 160 + r2 * Math.cos(angle);
        const y2 = 160 + r2 * Math.sin(angle);
        return (
          <line
            key={i}
            x1={x1.toFixed(2)}
            y1={y1.toFixed(2)}
            x2={x2.toFixed(2)}
            y2={y2.toFixed(2)}
            stroke={i % 6 === 0 ? accentColor : strokeColor}
            strokeWidth={i % 6 === 0 ? '1' : '0.6'}
          />
        );
      })}

      {/* Center sovereign point */}
      <rect
        x="156"
        y="156"
        width="8"
        height="8"
        transform="rotate(45 160 160)"
        stroke={accentColor}
        strokeWidth="1"
        fill="none"
      />
      <circle cx="160" cy="160" r="1.5" fill={accentColor} />
    </motion.svg>
  );
}
