import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Experience from '@/sections/Experience/Experience';
import { staticProfileRepository } from '@/services/ProfileRepository';

const { experience } = staticProfileRepository.getProfile();
const [firstRole, secondRole] = experience.roles;

function roleButton(company: string) {
  return screen.getByRole('button', { name: new RegExp(company) });
}

describe('Experience', () => {
  it('starts with the first role expanded', () => {
    if (!firstRole) throw new Error('profile has no roles');
    render(<Experience />);

    expect(roleButton(firstRole.company)).toHaveAttribute('aria-expanded', 'true');
  });

  it('collapses the open role when another one is opened', async () => {
    if (!firstRole || !secondRole) throw new Error('profile needs two roles');
    const user = userEvent.setup();
    render(<Experience />);

    await user.click(roleButton(secondRole.company));

    expect(roleButton(secondRole.company)).toHaveAttribute('aria-expanded', 'true');
    expect(roleButton(firstRole.company)).toHaveAttribute('aria-expanded', 'false');
  });

  it('presses the filter the user picks', async () => {
    const user = userEvent.setup();
    render(<Experience />);

    await user.click(screen.getByRole('button', { name: 'Operaciones' }));

    expect(screen.getByRole('button', { name: 'Operaciones' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Todo' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('labels the section with its title', () => {
    render(<Experience />);

    expect(screen.getByRole('region', { name: /Experiencia/ })).toBeInTheDocument();
  });

  it('collapses the open role when it is clicked again', async () => {
    if (!firstRole) throw new Error('profile has no roles');
    const user = userEvent.setup();
    render(<Experience />);

    await user.click(roleButton(firstRole.company));

    experience.roles.forEach((role) => {
      expect(roleButton(role.company)).toHaveAttribute('aria-expanded', 'false');
    });
  });

  it('dims the roles outside the chosen filter', async () => {
    const user = userEvent.setup();
    render(<Experience />);

    await user.click(screen.getByRole('button', { name: 'Operaciones' }));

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
