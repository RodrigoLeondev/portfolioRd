import { useState, type ReactNode } from 'react';
import { ModeContext } from '@/context/ModeContext';
import type { Track } from '@/domain/types';

interface ModeProviderProps {
  children: ReactNode;
}

export function ModeProvider({ children }: ModeProviderProps) {
  const [mode, setMode] = useState<Track>('dev');

  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>;
}
