import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useProfile } from '@/hooks/useProfile';
import { staticProfileRepository } from '@/services/ProfileRepository';

describe('useProfile', () => {
  it('returns the profile from the repository', () => {
    const { result } = renderHook(() => useProfile());

    expect(result.current).toBe(staticProfileRepository.getProfile());
  });
});
