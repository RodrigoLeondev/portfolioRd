import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useInView } from '@/hooks/useInView';

type ObserverCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;

let trigger: ObserverCallback = () => {};
const disconnect = vi.fn();

class FakeObserver {
  constructor(callback: ObserverCallback) {
    trigger = callback;
  }
  observe() {}
  disconnect = disconnect;
}

describe('useInView', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    disconnect.mockClear();
  });

  it('becomes true once the element intersects and stops observing', () => {
    vi.stubGlobal('IntersectionObserver', FakeObserver);
    const ref = { current: document.createElement('div') };
    const { result } = renderHook(() => useInView(ref));

    expect(result.current).toBe(false);

    act(() => trigger([{ isIntersecting: true }]));

    expect(result.current).toBe(true);
    expect(disconnect).toHaveBeenCalled();
  });
});
