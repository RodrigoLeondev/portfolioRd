import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TitleSections from '@/components/layout/TitleSections';

describe('TitleSections', () => {
  it('renders the number and the title as a level-2 heading', () => {
    render(<TitleSections title="Sección" numCounterSection="05" />);

    expect(screen.getByText('05')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Sección' })).toBeInTheDocument();
  });

  it('shows the description only when it is given', () => {
    const { rerender } = render(<TitleSections title="Sección" numCounterSection="05" />);

    expect(screen.queryByText('Subtítulo')).not.toBeInTheDocument();

    rerender(<TitleSections title="Sección" numCounterSection="05" description="Subtítulo" />);

    expect(screen.getByText('Subtítulo')).toBeInTheDocument();
  });
});
