import { describe, expect, it } from 'vitest';
import { matchesTrackFilter } from '@/domain/tracks';

describe('matchesTrackFilter', () => {
  it('always matches the all filter', () => {
    expect(matchesTrackFilter(['ops'], 'all')).toBe(true);
  });

  it('matches when the role includes the filtered track', () => {
    expect(matchesTrackFilter(['dev', 'ops'], 'ops')).toBe(true);
  });

  it('does not match when the role lacks the filtered track', () => {
    expect(matchesTrackFilter(['dev'], 'ops')).toBe(false);
  });
});
