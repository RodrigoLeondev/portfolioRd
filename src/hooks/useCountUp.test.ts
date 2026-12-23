import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useCountUp } from '@/hooks/useCountUp';

describe('useCountUp', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('stays at zero while not started', () => {
    const { result } = renderHook(() => useCountUp(70, false));

    act(() => vi.advanceTimersByTime(2000));

    expect(result.current).toBe(0);
  });

  it('reaches the target when the duration ends', () => {
    const { result } = renderHook(() => useCountUp(70, true, 1000));

    act(() => vi.advanceTimersByTime(1100));

    expect(result.current).toBe(70);
  });

  it('jumps to the target when the user prefers reduced motion', () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    const { result } = renderHook(() => useCountUp(70, true, 1000));

    act(() => vi.advanceTimersByTime(20));

    expect(result.current).toBe(70);
  });
});
