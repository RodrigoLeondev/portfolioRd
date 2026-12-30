import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ModeProvider } from '@/context/ModeProvider';
import { Hero } from '@/sections/Hero/Hero';
import { staticProfileRepository } from '@/services/ProfileRepository';

const { modes } = staticProfileRepository.getProfile().hero;

function renderHero() {
  render(
    <ModeProvider>
      <Hero />
    </ModeProvider>,
  );
}

describe('Hero', () => {
  it('shows the developer headline as the page h1', () => {
    renderHero();

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(modes.dev.headline);
  });

  it('switches the headline when the user picks Operaciones', async () => {
    const user = userEvent.setup();
    renderHero();

    await user.click(screen.getByRole('button', { name: 'Operaciones' }));

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(modes.ops.headline);
    expect(screen.getByText(modes.ops.subtitle)).toBeInTheDocument();
  });

  it('shows the stats of the selected mode', async () => {
    const user = userEvent.setup();
    renderHero();

    expect(screen.getByText('2+')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Operaciones' }));

    expect(screen.getByText('-70%')).toBeInTheDocument();
    expect(screen.queryByText('2+')).not.toBeInTheDocument();
  });
});
