import { useContext } from 'react';
import { ModeContext, type ModeContextValue } from '@/context/ModeContext';

export function useMode(): ModeContextValue {
  const context = useContext(ModeContext);
  if (!context) throw new Error('useMode must be used inside <ModeProvider>');
  return context;
}
