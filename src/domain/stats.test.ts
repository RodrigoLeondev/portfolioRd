import { describe, expect, it } from 'vitest';
import { formatStatValue, pickStats } from '@/domain/stats';
import type { Stat } from '@/domain/types';

const IMPACT: readonly Stat[] = [
  { id: 'costs', tracks: ['ops'], prefix: '-', value: 70, suffix: '%', label: 'costos' },
  { id: 'years', tracks: ['dev'], value: 2, suffix: '+', label: 'años' },
  { id: 'apps', tracks: ['dev'], value: 2, label: 'apps' },
];

describe('pickStats', () => {
  it('returns the stats in the order of the given ids', () => {
    const stats = pickStats(IMPACT, ['apps', 'costs']);

    expect(stats.map((stat) => stat.id)).toEqual(['apps', 'costs']);
  });

  it('skips unknown ids', () => {
    const stats = pickStats(IMPACT, ['years', 'missing']);

    expect(stats.map((stat) => stat.id)).toEqual(['years']);
  });
});

describe('formatStatValue', () => {
  it('joins prefix, value and suffix', () => {
    expect(
      formatStatValue({ id: 'a', tracks: [], prefix: '-', value: 70, suffix: '%', label: '' }),
    ).toBe('-70%');
  });

  it('works without prefix', () => {
    expect(formatStatValue({ id: 'b', tracks: [], value: 2, suffix: '+', label: '' })).toBe('2+');
  });

  it('formats an overridden value', () => {
    expect(
      formatStatValue({ id: 'c', tracks: [], prefix: '-', value: 70, suffix: '%', label: '' }, 35),
    ).toBe('-35%');
  });
});
