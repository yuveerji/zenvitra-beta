'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BACKDROP_VARIANTS, MODAL_PANEL_VARIANTS } from '@/lib/motion';
import { useModalAccessibility } from '@/components/motion/MotionPrimitives';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  className,
}) => {
  useModalAccessibility(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="ui-modal-backdrop"
          variants={BACKDROP_VARIANTS}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[120] overflow-y-auto bg-black/70 backdrop-blur-md p-3 sm:p-6 flex flex-col justify-start sm:justify-center items-center"
        >
          <motion.div
            key="ui-modal-panel"
            variants={MODAL_PANEL_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className={cn(
              'relative w-full max-w-lg p-6 sm:p-8 border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)] shadow-[var(--shadow-elevated)] space-y-6 my-auto max-h-[92vh] overflow-y-auto pb-24 sm:pb-8',
              className
            )}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-6 right-6 p-2 border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {(title || subtitle) && (
              <div className="space-y-1 pr-10 border-b border-[var(--color-border)] pb-4">
                {title && <h3 className="text-lg font-bold ultra-display text-[var(--color-text-primary)]">{title}</h3>}
                {subtitle && <p className="text-xs ultra-meta text-[var(--color-text-secondary)] leading-relaxed">{subtitle}</p>}
              </div>
            )}

            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};