import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Role } from '@/domain/types';
import { ExperienceItem } from '@/sections/Experience/ExperienceItem';

const role: Role = {
  id: 'test-role',
  company: 'Empresa de prueba',
  title: 'Puesto de prueba',
  period: 'ene 2020 – dic 2021',
  tracks: ['dev'],
  summary: 'Resumen de prueba',
  highlights: ['Logro uno', 'Logro dos'],
  tags: ['Etiqueta A', 'Etiqueta B'],
};

function renderItem(open: boolean, onToggle = vi.fn()) {
  render(
    <ol>
      <ExperienceItem role={role} open={open} dimmed={false} onToggle={onToggle} />
    </ol>,
  );
  const button = screen.getByRole('button');
  const panel = document.getElementById(button.getAttribute('aria-controls') ?? '');
  return { button, panel };
}

describe('ExperienceItem', () => {
  it('shows the period, title, company and summary', () => {
    renderItem(false);

    expect(screen.getByText(role.period)).toBeInTheDocument();
    expect(screen.getByText(role.title, { exact: false })).toBeInTheDocument();
    expect(screen.getByText(`· ${role.company}`)).toBeInTheDocument();
    expect(screen.getByText(role.summary)).toBeInTheDocument();
  });

  it('keeps the panel inert while collapsed', () => {
    const { button, panel } = renderItem(false);

    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(panel).toHaveAttribute('inert');
  });

  it('shows the highlights and tags when expanded', () => {
    const { button, panel } = renderItem(true);

    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(panel).not.toHaveAttribute('inert');
    [...role.highlights, ...role.tags].forEach((text) => {
      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });

  it('calls onToggle when the header is clicked', async () => {
    const user = userEvent.setup();
    const handleToggle = vi.fn();
    const { button } = renderItem(false, handleToggle);

    await user.click(button);

    expect(handleToggle).toHaveBeenCalledOnce();
  });
});
