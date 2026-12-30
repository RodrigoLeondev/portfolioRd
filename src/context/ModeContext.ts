import { createContext } from 'react';
import type { Track } from '@/domain/types';

export interface ModeContextValue {
  mode: Track;
  setMode: (mode: Track) => void;
}

export const ModeContext = createContext<ModeContextValue | null>(null);
