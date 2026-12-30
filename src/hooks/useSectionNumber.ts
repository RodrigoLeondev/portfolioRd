import { getSectionNumber } from '@/domain/sections';
import type { SectionId } from '@/domain/types';
import { useMode } from '@/hooks/useMode';
import { useProfile } from '@/hooks/useProfile';

export function useSectionNumber(id: SectionId): string {
  const { hero } = useProfile();
  const { mode } = useMode();
  return getSectionNumber(hero.modes[mode].sections, id);
}
