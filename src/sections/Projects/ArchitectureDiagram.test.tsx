import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ArchitectureDiagram } from '@/sections/Projects/ArchitectureDiagram';

const nodes = [
  { title: 'Nodo A', caption: 'uno' },
  { title: 'Nodo B', caption: 'dos' },
  { title: 'Nodo C', caption: 'tres' },
];

describe('ArchitectureDiagram', () => {
  it('lists only the real nodes, not the arrows', () => {
    render(<ArchitectureDiagram nodes={nodes} platform="Plataforma" description="Descripción" />);

    expect(screen.getAllByRole('listitem')).toHaveLength(nodes.length);
  });

  it('shows the platform and the description', () => {
    render(<ArchitectureDiagram nodes={nodes} platform="Plataforma" description="Descripción" />);

    expect(screen.getByText('Plataforma')).toBeInTheDocument();
    expect(screen.getByText('Descripción')).toBeInTheDocument();
  });
});
