import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Nav from '@/components/layout/Nav';
import { staticProfileRepository } from '@/services/ProfileRepository';

const profile = staticProfileRepository.getProfile();

describe('Nav', () => {
  it('renders one link per nav entry', () => {
    render(<Nav />);

    const nav = screen.getByRole('navigation', { name: 'Secciones' });
    const links = within(nav).getAllByRole('link');

    expect(links).toHaveLength(profile.nav.length);
    profile.nav.forEach((entry, index) => {
      expect(links[index]).toHaveTextContent(entry.label);
      expect(links[index]).toHaveAttribute('href', entry.href);
    });
  });
});
