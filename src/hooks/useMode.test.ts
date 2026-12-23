import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useMode } from '@/hooks/useMode';

describe('useMode', () => {
  it('throws when used outside ModeProvider', () => {
    expect(() => renderHook(() => useMode())).toThrow('useMode must be used inside <ModeProvider>');
  });
});
