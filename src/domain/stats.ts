import type { Stat } from '@/domain/types';

export function pickStats(impact: readonly Stat[], ids: readonly string[]): Stat[] {
  return ids.flatMap((id) => impact.find((stat) => stat.id === id) ?? []);
}

export function formatStatValue(stat: Stat, value: number = stat.value): string {
  return `${stat.prefix ?? ''}${value}${stat.suffix ?? ''}`;
}
