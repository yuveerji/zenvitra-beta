'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LiveTelemetryBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.25, ease: [0.19, 1, 0.22, 1] }}
      className="w-full max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-6"
    >
      <div className="flex flex-wrap items-center gap-3 sm:gap-5 ultra-meta text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
        <span className="inline-flex items-center gap-2 text-[var(--color-text-primary)] font-semibold">
          <span className="w-1.5 h-1.5 bg-[var(--color-accent)]" />
          <span>System Operational</span>
        </span>
        <span className="hidden md:inline text-[var(--color-border-strong)]">/</span>
        <span className="hidden md:inline-flex items-center gap-1.5">
          <Activity className="w-3 h-3 text-[var(--color-accent)]" />
          <span>Zero Trackers &bull; Chronological Feeds</span>
        </span>
      </div>

      <Link
        href="/pulse"
        className="group inline-flex items-center gap-2 ultra-meta text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors"
      >
        <span>Enter Network</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
}