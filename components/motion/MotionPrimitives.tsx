'use client';

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { Check, ChevronDown, Loader2 } from 'lucide-react';
import {
  BACKDROP_VARIANTS,
  MODAL_PANEL_VARIANTS,
  DROPDOWN_VARIANTS,
  MOTION_EASE,
  MOTION_DURATION,
} from '@/lib/motion';

/**
 * Shared scroll-lock & Escape-to-close hook with focus restoration.
 * Safely handles rapid toggling without leaving body overflow locked.
 */
export function useModalAccessibility(isOpen: boolean, onClose: () => void) {
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && document.body.contains(previousFocusRef.current)) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);
}

/**
 * MotionRouteTransition — Subtle page-to-page opacity & gentle vertical glide.
 * Never blocks navigation or adds a splash screen.
 */
export function MotionRouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0.92, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_DURATION.route, ease: MOTION_EASE.enter }}
    >
      {children}
    </motion.div>
  );
}

/**
 * MotionModal — Complete accessible modal with guaranteed exit animation,
 * animated backdrop overlay, Escape dismissal, scroll lock, and focus restoration.
 */
interface MotionModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
  className?: string;
  zIndexClass?: string;
  closeOnBackdrop?: boolean;
  ariaLabel?: string;
}

export function MotionModal({
  isOpen,
  onClose,
  children,
  maxWidthClass = 'max-w-xl',
  className = '',
  zIndexClass = 'z-[100]',
  closeOnBackdrop = true,
  ariaLabel,
}: MotionModalProps) {
  useModalAccessibility(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="motion-modal-backdrop"
          variants={BACKDROP_VARIANTS}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={closeOnBackdrop ? onClose : undefined}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          className={`fixed inset-0 ${zIndexClass} flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md overflow-y-auto`}
        >
          <motion.div
            key="motion-modal-panel"
            variants={MODAL_PANEL_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${maxWidthClass} ${className}`}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * MotionDropdown — Origin-aware popover/menu with crisp open & close animations.
 */
interface MotionDropdownProps {
  isOpen: boolean;
  children: React.ReactNode;
  className?: string;
  originClass?: string;
}

export function MotionDropdown({
  isOpen,
  children,
  className = '',
  originClass = 'origin-top-right',
}: MotionDropdownProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={DROPDOWN_VARIANTS}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={`${originClass} ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * MotionButton — Tactile 4-state button with layout-preserving loading & success transitions.
 */
interface MotionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  isSuccess?: boolean;
  loadingLabel?: string;
  successLabel?: string;
  children: React.ReactNode;
}

export function MotionButton({
  isLoading = false,
  isSuccess = false,
  loadingLabel,
  successLabel,
  children,
  className = '',
  disabled,
  ...props
}: MotionButtonProps) {
  return (
    <motion.button
      whileHover={disabled || isLoading ? undefined : { y: -1 }}
      whileTap={disabled || isLoading ? undefined : { scale: 0.985, y: 0 }}
      transition={{ duration: MOTION_DURATION.button, ease: MOTION_EASE.inOut }}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169E1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D19] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...(props as any)}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isLoading ? (
          <motion.span
            key="loading"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: MOTION_EASE.inOut }}
            className="inline-flex items-center gap-2"
          >
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            {loadingLabel ? <span>{loadingLabel}</span> : children}
          </motion.span>
        ) : isSuccess ? (
          <motion.span
            key="success"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: MOTION_EASE.enter }}
            className="inline-flex items-center gap-2"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{successLabel || 'Done'}</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.14, ease: MOTION_EASE.inOut }}
            className="inline-flex items-center gap-2"
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/**
 * MotionAccordion — Smooth height + opacity expansion/collapse with rotating indicator.
 * Never clips arbitrary heights and respects AnimatePresence exit timing.
 */
interface MotionAccordionProps {
  title: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
}

export function MotionAccordion({
  title,
  isOpen,
  onToggle,
  children,
  className = '',
  triggerClassName = '',
  contentClassName = '',
}: MotionAccordionProps) {
  return (
    <div className={className}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between gap-4 text-left cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169E1] ${triggerClassName}`}
      >
        <div className="flex-1 min-w-0">{title}</div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: MOTION_DURATION.icon, ease: MOTION_EASE.inOut }}
          className="shrink-0"
          aria-hidden="true"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="accordion-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: MOTION_DURATION.accordion, ease: MOTION_EASE.inOut }}
            className="overflow-hidden"
          >
            <div className={contentClassName}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * MotionDisclosureMessage — Controlled enter/exit for form errors and live status banners.
 */
export function MotionDisclosureMessage({
  message,
  className = '',
  role = 'alert',
}: {
  message: string | null | undefined;
  className?: string;
  role?: 'alert' | 'status';
}) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          key={message}
          role={role}
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          transition={{ duration: 0.2, ease: MOTION_EASE.inOut }}
          className={`overflow-hidden ${className}`}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
