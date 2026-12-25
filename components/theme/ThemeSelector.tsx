'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Monitor, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme, ThemePreference } from '@/context/ThemeContext';
import { DROPDOWN_VARIANTS } from '@/lib/motion';

interface ThemeSelectorProps {
  variant?: 'compact' | 'segmented';
  className?: string;
  align?: 'left' | 'right';
}

const THEME_OPTIONS: {
  id: ThemePreference;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  hint: string;
}[] = [
  { id: 'light', label: 'LIGHT', icon: Sun, hint: 'Ivory editorial mode' },
  { id: 'dark', label: 'DARK', icon: Moon, hint: 'Midnight primary mode' },
  { id: 'system', label: 'SYSTEM', icon: Monitor, hint: 'Match OS appearance' },
];

export function ThemeSelector({
  variant = 'compact',
  className = '',
  align = 'right',
}: ThemeSelectorProps) {
  const { theme, resolvedTheme, setTheme, mounted } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (variant === 'segmented') {
    return (
      <div
        role="radiogroup"
        aria-label="Theme preference"
        className={`inline-flex items-center border border-[var(--color-border)] bg-[var(--color-surface-deep)] p-0.5 gap-0.5 ${className}`}
      >
        {THEME_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const active = mounted && theme === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTheme(opt.id)}
              title={opt.hint}
              className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 ultra-meta text-[10px] font-semibold tracking-[0.14em] transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--color-text-primary)] text-[var(--color-bg)]'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]'
              }`}
            >
              <Icon className="w-3 h-3 shrink-0" />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const ActiveIcon = !mounted
    ? Moon
    : theme === 'system'
    ? Monitor
    : resolvedTheme === 'light'
    ? Sun
    : Moon;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Color theme: ${mounted ? theme : 'dark'}. Click to switch.`}
        title={`Theme: ${mounted ? theme.toUpperCase() : 'DARK'}`}
        className="h-8 w-8 sm:h-9 sm:w-9 flex items-center justify-center border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors cursor-pointer shrink-0"
      >
        <ActiveIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Choose color theme"
            variants={DROPDOWN_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`absolute top-full mt-2 w-48 border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] shadow-[var(--shadow-elevated)] p-1.5 z-[160] ${
              align === 'right' ? 'right-0 origin-top-right' : 'left-0 origin-top-left'
            }`}
          >
            <div className="px-2.5 py-1.5 border-b border-[var(--color-border)] mb-1 flex items-center justify-between">
              <span className="ultra-meta text-[9px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                Appearance
              </span>
              <span className="ultra-meta text-[9px] uppercase tracking-[0.14em] text-[var(--color-accent)] font-semibold">
                {mounted ? resolvedTheme : 'dark'}
              </span>
            </div>

            {THEME_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const isSelected = mounted && theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setTheme(opt.id);
                    setOpen(false);
                  }}
                  className={`w-full px-2.5 py-2 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--color-accent-soft)] text-[var(--color-text-primary)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
                      }`}
                    />
                    <span className="flex flex-col min-w-0">
                      <span className="ultra-meta text-[10px] font-bold tracking-[0.16em]">
                        {opt.label}
                      </span>
                      <span className="text-[10px] text-[var(--color-text-muted)] truncate">
                        {opt.hint}
                      </span>
                    </span>
                  </span>
                  {isSelected && (
                    <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ThemeSelector;
