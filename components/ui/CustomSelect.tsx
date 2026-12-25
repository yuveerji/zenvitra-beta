'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function CustomSelect({
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  className = '',
  disabled = false,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsOpen((prev) => !prev);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        const currIndex = options.findIndex((opt) => opt.value === value);
        const nextIndex = currIndex < options.length - 1 ? currIndex + 1 : 0;
        onChange(options[nextIndex].value);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        const currIndex = options.findIndex((opt) => opt.value === value);
        const prevIndex = currIndex > 0 ? currIndex - 1 : options.length - 1;
        onChange(options[prevIndex].value);
      }
    }
  };

  const SelectedIcon = selectedOption?.icon;

  return (
    <div ref={dropdownRef} className={`relative w-full ${className}`}>
      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full px-4 py-3 border text-left flex items-center justify-between gap-3 transition-colors duration-200 cursor-pointer select-none group bg-[var(--color-surface)] ${
          isOpen
            ? 'border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]'
            : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {SelectedIcon && (
            <div className="w-7 h-7 bg-[var(--color-accent-soft)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
              <SelectedIcon className="w-3.5 h-3.5" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-[var(--color-text-primary)] truncate flex items-center gap-2">
              <span>{selectedOption ? selectedOption.label : placeholder}</span>
              {selectedOption?.badge && (
                <span className="px-1.5 py-0.5 text-[9px] ultra-meta font-bold bg-[var(--color-accent-soft)] border border-[var(--color-border)] text-[var(--color-accent)] uppercase tracking-wider">
                  {selectedOption.badge}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <ChevronDown
            className={`w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[var(--color-accent)]' : ''
            }`}
          />
        </div>
      </button>

      {/* Flyout Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 right-0 top-full mt-2 z-50 p-1.5 bg-[var(--color-surface-elevated)] border border-[var(--color-border-strong)] shadow-[var(--shadow-elevated)] space-y-1 overflow-hidden"
          >
            <div className="max-h-64 overflow-y-auto no-scrollbar space-y-0.5 p-0.5">
              {options.map((option) => {
                const isSelected = option.value === value;
                const OptionIcon = option.icon;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`w-full p-2.5 text-left transition-colors duration-150 flex items-center justify-between gap-3 cursor-pointer group border ${
                      isSelected
                        ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)] text-[var(--color-text-primary)]'
                        : 'bg-transparent border-transparent hover:bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {OptionIcon && (
                        <div
                          className={`w-8 h-8 flex items-center justify-center shrink-0 transition-colors border ${
                            isSelected
                              ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)] text-[var(--color-accent)]'
                              : 'bg-[var(--color-bg-secondary)] border-[var(--color-border)] text-[var(--color-text-muted)]'
                          }`}
                        >
                          <OptionIcon className="w-4 h-4" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-semibold ${isSelected ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-primary)]'}`}>
                            {option.label}
                          </span>
                          {option.badge && (
                            <span className="px-1.5 py-0.5 text-[9px] ultra-meta bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-muted)] uppercase">
                              {option.badge}
                            </span>
                          )}
                        </div>
                        {option.description && (
                          <p className="text-[10px] text-[var(--color-text-muted)] ultra-meta leading-tight mt-0.5 truncate">
                            {option.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {isSelected && (
                      <div className="w-5 h-5 bg-[var(--color-accent)] text-[#F4F2ED] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CustomSelect;
