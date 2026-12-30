import { describe, expect, it } from 'vitest';
import { fullWidthProjectIds, isWideProject } from '@/domain/projects';
import type { Project, ProjectVisual } from '@/domain/types';

function project(id: string, visual: ProjectVisual = { kind: 'none' }): Project {
  return {
    id,
    title: id,
    context: '',
    problem: '',
    role: '',
    result: '',
    stack: [],
    tracks: ['dev'],
    visual,
  };
}

const architecture: ProjectVisual = {
  kind: 'architecture',
  nodes: [],
  platform: '',
  description: '',
};

describe('isWideProject', () => {
  it('is wide only with an architecture visual', () => {
    expect(isWideProject(project('a', architecture))).toBe(true);
    expect(isWideProject(project('b', { kind: 'stepper', label: '', steps: [] }))).toBe(false);
    expect(isWideProject(project('c'))).toBe(false);
  });
});

describe('fullWidthProjectIds', () => {
  it('includes the architecture projects', () => {
    const ids = fullWidthProjectIds([project('wide', architecture), project('x'), project('y')]);

    expect([...ids]).toEqual(['wide']);
  });

  it('adds the half-width project left alone in its row', () => {
    const ids = fullWidthProjectIds([project('wide', architecture), project('alone')]);

    expect([...ids]).toEqual(['wide', 'alone']);
  });

  it('keeps a pair of half-width projects side by side', () => {
    expect(fullWidthProjectIds([project('x'), project('y')]).size).toBe(0);
  });
});
