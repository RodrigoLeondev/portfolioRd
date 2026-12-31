import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from '@/components/ui/Badge';

describe('Badge', () => {
  it('renders its text', () => {
    render(<Badge dot="filled">Completado</Badge>);

    expect(screen.getByText('Completado')).toBeInTheDocument();
  });
});
