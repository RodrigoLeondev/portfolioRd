import { useRef } from 'react';
import { formatStatValue } from '@/domain/stats';
import type { Stat } from '@/domain/types';
import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useInView';

interface CountUpStatProps {
  stat: Stat;
}

export function CountUpStat({ stat }: CountUpStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const value = useCountUp(stat.value, inView);

  return (
    <div ref={ref} className="flex flex-col items-center gap-1 text-center">
      <dt className="align-center text-sm font-medium text-muted">{stat.label}</dt>
      <dd className="order-first font-display text-2xl font-medium text-accent tabular-nums sm:text-3xl">
        <span aria-hidden="true">{formatStatValue(stat, value)}</span>
        <span className="sr-only">{formatStatValue(stat)}</span>
      </dd>
    </div>
  );
}
