import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Footer } from '@/components/layout/Footer';

describe('Footer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2030-01-01T12:00:00'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows the current year in the contentinfo landmark', () => {
    render(<Footer />);

    expect(screen.getByRole('contentinfo')).toHaveTextContent('2030');
  });
});
