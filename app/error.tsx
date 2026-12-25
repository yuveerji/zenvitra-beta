'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw, ArrowLeft, Home } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { ThemeSelector } from '@/components/theme/ThemeSelector';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalErrorPage({ error, reset }: ErrorProps) {
  const [isReloading, setIsReloading] = useState(false);

  useEffect(() => {
    console.error('[ZENVITRA PROTOCOL ERROR]', error);
  }, [error]);

  const handleReload = () => {
    setIsReloading(true);
    try {
      reset();
    } catch {
      window.location.reload();
    }
    setTimeout(() => {
      window.location.reload();
    }, 400);
  };

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text-primary)] flex flex-col justify-between ultra-ui">
      <header className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 py-6 border-b border-[var(--color-border)] flex items-center justify-between gap-4">
        <BrandLogo size="sm" />
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline-flex items-center gap-2 ultra-meta text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.2em]">
            <span className="w-1.5 h-1.5 bg-rose-500" />
            <span>Fault Isolation Active</span>
          </span>
          <ThemeSelector variant="compact" />
        </div>
      </header>

      <main className="max-w-2xl w-full mx-auto px-6 py-16 space-y-8 my-auto text-left">
        <div className="flex items-center gap-3 ultra-meta text-[11px] uppercase tracking-[0.22em] text-rose-500">
          <AlertTriangle className="w-4 h-4" />
          <span>Runtime Interruption</span>
          {error.digest && (
            <span className="text-[var(--color-text-muted)]">/ #{error.digest.slice(0, 8)}</span>
          )}
        </div>

        <h1 className="ultra-display font-bold text-4xl sm:text-6xl text-[var(--color-text-primary)] leading-[0.96]">
          This page could not{' '}
          <span className="ultra-editorial italic font-normal text-[var(--color-text-secondary)]">
            load properly.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-lg leading-relaxed">
          A runtime interruption occurred within this route. Your session, security state, and credentials remain safe.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleReload}
            disabled={isReloading}
            className="px-7 py-3.5 bg-[var(--color-text-primary)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-[#F4F2ED] ultra-meta text-xs font-bold uppercase tracking-[0.18em] transition-colors inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${isReloading ? 'animate-spin' : ''}`} />
            <span>{isReloading ? 'Reloading...' : 'Reload Page'}</span>
          </button>

          <button
            type="button"
            onClick={handleBack}
            className="px-6 py-3.5 border border-[var(--color-border-strong)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] ultra-meta text-xs uppercase tracking-[0.18em] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go Back</span>
          </button>

          <Link
            href="/"
            className="px-6 py-3.5 border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-strong)] ultra-meta text-xs uppercase tracking-[0.18em] transition-colors inline-flex items-center gap-2"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </div>
      </main>

      <footer className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 py-6 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-4 ultra-meta text-[11px] text-[var(--color-text-muted)]">
        <span>ZENVITRA &bull; By Youth. For Youth.</span>
        <div className="flex items-center gap-6">
          <Link href="/contact" className="hover:text-[var(--color-text-primary)] transition-colors">
            Contact Support
          </Link>
          <Link href="/guidelines" className="hover:text-[var(--color-text-primary)] transition-colors">
            Guidelines
          </Link>
        </div>
      </footer>
    </div>
  );
}
