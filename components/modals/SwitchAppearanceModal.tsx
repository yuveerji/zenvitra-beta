'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Check, X, Monitor } from 'lucide-react';
import { useTheme, ThemePreference } from '@/context/ThemeContext';
import { BACKDROP_VARIANTS, MODAL_PANEL_VARIANTS } from '@/lib/motion';
import { useModalAccessibility } from '@/components/motion/MotionPrimitives';

interface SwitchAppearanceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SwitchAppearanceModal({ isOpen, onClose }: SwitchAppearanceModalProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  useModalAccessibility(isOpen, onClose);

  const themes: {
    id: ThemePreference;
    name: string;
    desc: string;
    swatchBg: string;
    swatchBorder: string;
    swatchAccent: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'dark',
      name: 'Dark Mode',
      desc: 'Midnight #080D19, brushed silver, ivory ink & cobalt accents (Primary)',
      swatchBg: '#080D19',
      swatchBorder: '#293447',
      swatchAccent: '#4169E1',
      icon: Moon,
    },
    {
      id: 'light',
      name: 'Light Mode',
      desc: 'Editorial ivory #F4F2ED, crisp architectural surfaces & ink typography',
      swatchBg: '#F4F2ED',
      swatchBorder: '#D9DCE1',
      swatchAccent: '#315ACB',
      icon: Sun,
    },
    {
      id: 'system',
      name: 'System Preference',
      desc: 'Automatically follows your operating system light or dark setting',
      swatchBg: 'linear-gradient(135deg, #080D19 50%, #F4F2ED 50%)',
      swatchBorder: '#8993A1',
      swatchAccent: '#4169E1',
      icon: Monitor,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="appearance-modal-backdrop"
          variants={BACKDROP_VARIANTS}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Switch Appearance"
          className="fixed inset-0 z-[120] overflow-y-auto flex flex-col justify-start sm:justify-center items-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
        >
          <motion.div
            key="appearance-modal-panel"
            variants={MODAL_PANEL_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[var(--color-surface-elevated)] border border-[var(--color-border-strong)] p-6 shadow-[var(--shadow-elevated)] relative z-10 text-[var(--color-text-primary)] select-none ultra-ui my-auto max-h-[92vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[var(--color-accent-soft)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-accent)]">
                  {resolvedTheme === 'light' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="ultra-display font-bold text-base text-[var(--color-text-primary)]">
                    Switch Appearance
                  </h3>
                  <p className="ultra-meta text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                    Active: {resolvedTheme}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close appearance modal"
                className="p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Theme Options */}
            <div className="space-y-2.5 py-5" role="radiogroup" aria-label="Theme mode">
              {themes.map((t) => {
                const active = theme === t.id;
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setTheme(t.id)}
                    className={`w-full text-left p-4 border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                      active
                        ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)]'
                        : 'bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-border-strong)]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-9 h-9 border flex items-center justify-center shrink-0"
                        style={{ background: t.swatchBg, borderColor: t.swatchBorder }}
                      >
                        <div className="w-2.5 h-2.5" style={{ backgroundColor: t.swatchAccent }} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Icon className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
                          <h4 className="font-semibold text-xs text-[var(--color-text-primary)]">
                            {t.name}
                          </h4>
                        </div>
                        <p className="text-[11px] text-[var(--color-text-secondary)] mt-0.5 leading-snug">
                          {t.desc}
                        </p>
                      </div>
                    </div>

                    {active && (
                      <div className="w-6 h-6 bg-[var(--color-accent)] text-[#F4F2ED] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between">
              <span className="ultra-meta text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                Saved across all routes
              </span>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-[var(--color-text-primary)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-[#F4F2ED] ultra-meta text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
