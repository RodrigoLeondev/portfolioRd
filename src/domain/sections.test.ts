import { describe, expect, it } from 'vitest';
import { getSectionNumber } from '@/domain/sections';
import type { SectionId } from '@/domain/types';

const sections: readonly SectionId[] = ['sobre-mi', 'experiencia', 'proyectos'];

describe('getSectionNumber', () => {
  it('returns the position of the section with two digits', () => {
    expect(getSectionNumber(sections, 'proyectos')).toBe('03');
  });

  it('returns an empty string when the section is not listed', () => {
    expect(getSectionNumber(sections, 'stack')).toBe('');
  });
});
