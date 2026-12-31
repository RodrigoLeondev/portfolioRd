import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LinkButton } from '@/components/ui/LinkButton';

describe('LinkButton', () => {
  it('opens the link in a new tab and says so to screen readers', () => {
    render(<LinkButton href="https://example.com">Sitio</LinkButton>);

    const link = screen.getByRole('link', { name: /Sitio.*pestaña nueva/ });

    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');
  });
});
