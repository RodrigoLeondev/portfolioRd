import { describe, expect, it } from 'vitest';
import { navLinksFor } from '@/domain/nav';
import type { NavLink } from '@/domain/types';

const links: readonly NavLink[] = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#stack', label: 'Stack', mode: 'dev' },
  { href: '#contacto', label: 'Contacto' },
];

describe('navLinksFor', () => {
  it('includes the dev-only link in dev mode', () => {
    expect(navLinksFor(links, 'dev').map((link) => link.href)).toEqual([
      '#sobre-mi',
      '#stack',
      '#contacto',
    ]);
  });

  it('drops the dev-only link in ops mode and keeps the order', () => {
    expect(navLinksFor(links, 'ops').map((link) => link.href)).toEqual(['#sobre-mi', '#contacto']);
  });
});
