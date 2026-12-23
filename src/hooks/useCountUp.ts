import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/services/motion';

function easeOutCubic(progress: number): number {
  return 1 - (1 - progress) ** 3;
}

export function useCountUp(target: number, start: boolean, durationMs = 1200): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    const duration = prefersReducedMotion() ? 0 : durationMs;
    let startTime: number | null = null;
    let frame = requestAnimationFrame(function step(now) {
      startTime ??= now;
      const progress = duration === 0 ? 1 : Math.min((now - startTime) / duration, 1);
      setValue(Math.round(target * easeOutCubic(progress)));
      if (progress < 1) frame = requestAnimationFrame(step);
    });

    return () => cancelAnimationFrame(frame);
  }, [target, start, durationMs]);

  return value;
}
