import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Container } from '@/components/ui/Container';

interface SectionProps {
  id?: string;
  label?: string;
  title?: string;
  children?: ReactNode;
  className?: string;
}

export function Section({ id, label, title, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('scroll-mt-20 py-16 sm:py-24', className)}
    >
      <Container>
        {label && (
          <p className="font-mono text-xs tracking-widest text-accent uppercase">{label}</p>
        )}
        <h2
          id={`${id}-title`}
          className="mt-2 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
