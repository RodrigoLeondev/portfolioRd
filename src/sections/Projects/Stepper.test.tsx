import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Stepper } from '@/sections/Projects/Stepper';

describe('Stepper', () => {
  it('renders the steps as an ordered list with an accessible name', () => {
    render(<Stepper label="Flujo de prueba" steps={['Inicio', 'Medio', 'Fin']} />);

    const list = screen.getByRole('list', { name: 'Flujo de prueba' });

    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
    expect(within(list).getByText('Medio')).toBeInTheDocument();
  });
});
