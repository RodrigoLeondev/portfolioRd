import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ModeSwitch } from '@/components/layout/ModeSwitch';
import Nav from '@/components/layout/Nav';
import { ModeProvider } from '@/context/ModeProvider';
import { navLinksFor } from '@/domain/nav';
import { staticProfileRepository } from '@/services/ProfileRepository';

const profile = staticProfileRepository.getProfile();
const devLinks = navLinksFor(profile.nav, 'dev');

function renderNav() {
  render(
    <ModeProvider>
      <ModeSwitch />
      <Nav />
    </ModeProvider>,
  );
}

describe('Nav', () => {
  it('renders one link per nav entry', () => {
    renderNav();

    const nav = screen.getByRole('navigation', { name: 'Secciones' });
    const links = within(nav).getAllByRole('link');

    expect(links).toHaveLength(devLinks.length);
    devLinks.forEach((entry, index) => {
      expect(links[index]).toHaveTextContent(entry.label);
      expect(links[index]).toHaveAttribute('href', entry.href);
    });
  });

  it('opens the mobile menu from the hamburger button', async () => {
    const user = userEvent.setup();
    renderNav();

    const toggle = screen.getByRole('button', { name: 'Abrir menú' });
    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const menu = screen.getByRole('navigation', { name: 'Secciones (móvil)' });
    const [sectionsList] = within(menu).getAllByRole('list');
    if (!sectionsList) throw new Error('mobile menu has no sections list');
    expect(within(sectionsList).getAllByRole('link')).toHaveLength(devLinks.length);
  });

  it('closes the mobile menu when a link is chosen', async () => {
    const user = userEvent.setup();
    renderNav();

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }));
    const menu = screen.getByRole('navigation', { name: 'Secciones (móvil)' });
    const [firstLink] = within(menu).getAllByRole('link');
    if (!firstLink) throw new Error('mobile menu has no links');
    await user.click(firstLink);

    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(screen.queryByRole('navigation', { name: 'Secciones (móvil)' })).not.toBeInTheDocument();
  });

  it('shows the CV downloads inside the mobile menu', async () => {
    const user = userEvent.setup();
    renderNav();

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }));

    const cvList = screen.getByRole('list', { name: 'Descargar CV' });
    const links = within(cvList).getAllByRole('link');
    expect(links).toHaveLength(profile.cvs.length);
    profile.cvs.forEach((cv, index) => {
      expect(links[index]).toHaveTextContent(cv.label);
      expect(links[index]).toHaveAttribute('href', cv.href);
      expect(links[index]).toHaveAttribute('download');
    });
  });

  it('hides the Stack link when the user picks Operaciones', async () => {
    const user = userEvent.setup();
    renderNav();
    const nav = screen.getByRole('navigation', { name: 'Secciones' });
    expect(within(nav).getByRole('link', { name: 'Stack' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Operaciones' }));

    expect(within(nav).queryByRole('link', { name: 'Stack' })).not.toBeInTheDocument();
  });
});
