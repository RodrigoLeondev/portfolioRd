import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ModeSwitch } from '@/components/layout/ModeSwitch';
import { ModeProvider } from '@/context/ModeProvider';
import Experience from '@/sections/Experience/Experience';
import { staticProfileRepository } from '@/services/ProfileRepository';

const { experience, hero } = staticProfileRepository.getProfile();
const [firstRole, secondRole] = experience.roles;

function renderExperience() {
  render(
    <ModeProvider>
      <ModeSwitch />
      <Experience />
    </ModeProvider>,
  );
}

function roleButton(company: string) {
  return screen.getByRole('button', { name: new RegExp(company) });
}

function filterButton(name: string) {
  const group = screen.getByRole('group', { name: 'Resaltar experiencia por perfil' });
  return within(group).getByRole('button', { name });
}

function modeButton(name: string) {
  const group = screen.getByRole('group', { name: hero.switchLabel });
  return within(group).getByRole('button', { name });
}

describe('Experience', () => {
  it('starts with the first role expanded', () => {
    if (!firstRole) throw new Error('profile has no roles');
    renderExperience();

    expect(roleButton(firstRole.company)).toHaveAttribute('aria-expanded', 'true');
  });

  it('collapses the open role when another one is opened', async () => {
    if (!firstRole || !secondRole) throw new Error('profile needs two roles');
    const user = userEvent.setup();
    renderExperience();

    await user.click(roleButton(secondRole.company));

    expect(roleButton(secondRole.company)).toHaveAttribute('aria-expanded', 'true');
    expect(roleButton(firstRole.company)).toHaveAttribute('aria-expanded', 'false');
  });

  it('starts with the filter of the active mode', () => {
    renderExperience();

    expect(filterButton('Desarrollo')).toHaveAttribute('aria-pressed', 'true');
    expect(filterButton('Todo')).toHaveAttribute('aria-pressed', 'false');
  });

  it('follows the hero mode when it changes', async () => {
    const user = userEvent.setup();
    renderExperience();

    await user.click(modeButton('Operaciones'));

    expect(filterButton('Operaciones')).toHaveAttribute('aria-pressed', 'true');
    expect(filterButton('Desarrollo')).toHaveAttribute('aria-pressed', 'false');
  });

  it('presses the filter the user picks', async () => {
    const user = userEvent.setup();
    renderExperience();

    await user.click(filterButton('Todo'));

    expect(filterButton('Todo')).toHaveAttribute('aria-pressed', 'true');
    expect(filterButton('Desarrollo')).toHaveAttribute('aria-pressed', 'false');
  });

  it('labels the section with its title', () => {
    renderExperience();

    expect(screen.getByRole('region', { name: /Experiencia/ })).toBeInTheDocument();
  });

  it('collapses the open role when it is clicked again', async () => {
    if (!firstRole) throw new Error('profile has no roles');
    const user = userEvent.setup();
    renderExperience();

    await user.click(roleButton(firstRole.company));

    experience.roles.forEach((role) => {
      expect(roleButton(role.company)).toHaveAttribute('aria-expanded', 'false');
    });
  });

  it('dims the roles outside the chosen filter', async () => {
    const user = userEvent.setup();
    renderExperience();

    await user.click(filterButton('Operaciones'));

    experience.roles.forEach((role) => {
      const item = roleButton(role.company).closest('li');
      if (role.tracks.includes('ops')) {
        expect(item).not.toHaveAttribute('data-dimmed');
      } else {
        expect(item).toHaveAttribute('data-dimmed', 'true');
      }
    });
  });
});
