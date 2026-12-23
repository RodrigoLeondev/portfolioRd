import { describe, expect, it } from 'vitest';
import { staticProfileRepository } from '@/services/ProfileRepository';

describe('staticProfileRepository', () => {
  it('returns the profile', () => {
    const profile = staticProfileRepository.getProfile();

    expect(profile.shortName).toBe('Rodrigo León');
  });
});
