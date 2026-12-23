import type { Stat } from '@/domain/types';
import { CountUpStat } from '@/sections/Hero/CountUpStat';

interface HeroStatsProps {
  stats: readonly Stat[];
}

export function HeroStats({ stats }: HeroStatsProps) {
  return (
    <dl className="grid grid-cols-3 gap-4 border-y border-border py-6">
      {stats.map((stat) => (
        <CountUpStat key={stat.id} stat={stat} />
      ))}
    </dl>
  );
}
