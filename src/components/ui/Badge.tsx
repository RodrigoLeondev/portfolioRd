import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface BadgeProps {
  children: ReactNode;
  dot?: 'filled' | 'hollow';
  className?: string;
}

export function Badge({ children, dot, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent',
        className,
      )}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            'size-1.5 rounded-full',
            dot === 'filled' ? 'bg-accent' : 'border border-accent',
          )}
        />
      )}
      {children}
    </span>
  );
}
