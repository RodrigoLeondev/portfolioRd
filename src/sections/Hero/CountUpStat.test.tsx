import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Stat } from '@/domain/types';
import { CountUpStat } from '@/sections/Hero/CountUpStat';

const STAT: Stat = {
  id: 'costs',
  tracks: ['ops'],
  prefix: '-',
  value: 40,
  suffix: '%',
  label: 'costos',
};

describe('CountUpStat', () => {
  it('exposes the final value to screen readers and the label as a term', () => {
    render(
      <dl>
        <CountUpStat stat={STAT} />
      </dl>,
    );

    expect(screen.getByRole('term')).toHaveTextContent('costos');
    expect(screen.getByText('-40%')).toHaveClass('sr-only');
  });
});
