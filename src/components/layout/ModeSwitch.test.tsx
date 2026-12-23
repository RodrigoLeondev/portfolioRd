import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ModeSwitch } from '@/components/layout/ModeSwitch';
import { ModeProvider } from '@/context/ModeProvider';

function renderSwitch() {
  render(
    <ModeProvider>
      <ModeSwitch />
    </ModeProvider>,
  );
}

describe('ModeSwitch', () => {
  it('starts with the developer mode pressed', () => {
    renderSwitch();

    expect(screen.getByRole('button', { name: 'Desarrollo' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Operaciones' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('presses Operaciones when the user picks it', async () => {
    const user = userEvent.setup();
    renderSwitch();

    await user.click(screen.getByRole('button', { name: 'Operaciones' }));

    expect(screen.getByRole('button', { name: 'Operaciones' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Desarrollo' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });
});
