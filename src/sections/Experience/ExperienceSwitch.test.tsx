import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { TrackFilter } from '@/domain/types';
import ExperienceSwitch from '@/sections/Experience/ExperienceSwitch';

const options: readonly { value: TrackFilter; label: string }[] = [
  { value: 'all', label: 'Todo' },
  { value: 'dev', label: 'Desarrollo' },
  { value: 'ops', label: 'Operaciones' },
];

describe('ExperienceSwitch', () => {
  it('renders one button per option and presses only the selected one', () => {
    render(<ExperienceSwitch options={options} selectedOption="dev" onChange={vi.fn()} />);

    expect(screen.getAllByRole('button')).toHaveLength(options.length);
    expect(screen.getByRole('button', { name: 'Desarrollo' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Todo' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Operaciones' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('calls onChange with the value of the chosen option', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<ExperienceSwitch options={options} selectedOption="all" onChange={handleChange} />);

    await user.click(screen.getByRole('button', { name: 'Operaciones' }));

    expect(handleChange).toHaveBeenCalledWith('ops');
  });
});
