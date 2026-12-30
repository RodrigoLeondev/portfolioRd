import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { ModeProvider } from '@/context/ModeProvider';
import { useMode } from '@/hooks/useMode';
import { useSectionNumber } from '@/hooks/useSectionNumber';

function wrapper({ children }: { children: ReactNode }) {
  return <ModeProvider>{children}</ModeProvider>;
}

function renderSectionNumber() {
  return renderHook(
    () => ({ number: useSectionNumber('experiencia'), setMode: useMode().setMode }),
    { wrapper },
  );
}

describe('useSectionNumber', () => {
  it('numbers the section by its position in the developer mode', () => {
    const { result } = renderSectionNumber();

    expect(result.current.number).toBe('03');
  });

  it('renumbers the section when the mode changes', () => {
    const { result } = renderSectionNumber();

    act(() => result.current.setMode('ops'));

    expect(result.current.number).toBe('02');
  });
});
