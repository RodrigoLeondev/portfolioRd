import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppShell } from '@/components/layout/AppShell';

describe('AppShell', () => {
  it('renders children inside the main landmark', () => {
    render(
      <AppShell>
        <p>Page content</p>
      </AppShell>,
    );

    expect(screen.getByRole('main')).toHaveTextContent('Page content');
  });

  it('gives the main landmark the skip-link target id', () => {
    render(<AppShell />);

    expect(screen.getByRole('main')).toHaveAttribute('id', 'contenido');
  });

  it('renders the header and footer it receives', () => {
    render(<AppShell header={<header>Top</header>} footer={<footer>Bottom</footer>} />);

    expect(screen.getByRole('banner')).toHaveTextContent('Top');
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Bottom');
  });
});
