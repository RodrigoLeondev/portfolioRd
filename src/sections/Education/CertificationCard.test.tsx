import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Certification } from '@/domain/types';
import { CertificationCard } from '@/sections/Education/CertificationCard';

function renderCard(certification: Certification) {
  render(
    <ul>
      <CertificationCard {...certification} />
    </ul>,
  );
}

describe('CertificationCard', () => {
  it('shows a completed certification with its badge', () => {
    renderCard({ title: 'Curso A', issuer: 'Escuela A', date: '2024', status: 'completed' });

    expect(screen.getByRole('heading', { level: 3, name: 'Curso A' })).toBeInTheDocument();
    expect(screen.getByText('Escuela A')).toBeInTheDocument();
    expect(screen.getByText('2024')).toBeInTheDocument();
    expect(screen.getByText('Completado')).toBeInTheDocument();
  });

  it('shows En curso when the certification is in progress', () => {
    renderCard({ title: 'Curso B', issuer: 'Escuela B', date: '2025', status: 'in-progress' });

    expect(screen.getByText('En curso')).toBeInTheDocument();
    expect(screen.queryByText('Completado')).not.toBeInTheDocument();
  });
});
