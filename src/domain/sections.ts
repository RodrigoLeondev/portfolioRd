import type { SectionId } from '@/domain/types';

export function getSectionNumber(sections: readonly SectionId[], id: SectionId): string {
  const index = sections.indexOf(id);
  return index === -1 ? '' : String(index + 1).padStart(2, '0');
}
