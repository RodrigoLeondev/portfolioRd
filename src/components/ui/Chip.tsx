import type { ReactNode } from 'react';

interface ChipProps {
  children: ReactNode;
}

export function Chip({ children }: ChipProps) {
  return (
    <span className="inline-flex rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted">
      {children}
    </span>
  );
}
