import type { NavLink, Track } from '@/domain/types';

export function navLinksFor(links: readonly NavLink[], mode: Track): NavLink[] {
  return links.filter((link) => link.mode === undefined || link.mode === mode);
}
