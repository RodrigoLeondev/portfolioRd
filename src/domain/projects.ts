import type { Project } from '@/domain/types';

export function isWideProject(project: Project): boolean {
  return project.visual.kind === 'architecture';
}

export function fullWidthProjectIds(projects: readonly Project[]): ReadonlySet<string> {
  const halves = projects.filter((project) => !isWideProject(project));
  const orphan = halves.length % 2 === 1 ? halves[halves.length - 1] : undefined;
  const ids = projects.filter(isWideProject).map((project) => project.id);
  return new Set(orphan ? [...ids, orphan.id] : ids);
}
