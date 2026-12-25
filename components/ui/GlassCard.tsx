import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  intensity?: 'subtle' | 'standard' | 'high';
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  glow = false,
  intensity = 'standard',
  ...props
}) => {
  const intensities = {
    subtle: 'bg-[var(--color-bg-secondary)] border border-[var(--color-border)]',
    standard: 'bg-[var(--color-surface)] border border-[var(--color-border)]',
    high: 'bg-[var(--color-surface-elevated)] border border-[var(--color-border-strong)] shadow-[var(--shadow-elevated)]',
  };

  return (
    <div
      className={cn(
        'p-6 transition-colors',
        intensities[intensity],
        glow && 'hover:border-[var(--color-accent)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};