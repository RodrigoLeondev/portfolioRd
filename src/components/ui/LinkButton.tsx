import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { buttonStyles } from '@/components/ui/buttonStyles';

interface LinkButtonProps {
  href: string;
  children: ReactNode;
}

export function LinkButton({ href, children }: LinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={buttonStyles(
        'secondary',
        'md',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
      )}
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4" />
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );
}
