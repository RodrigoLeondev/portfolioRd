import { describe, expect, it } from 'vitest';
import { splitHighlights, stripHighlights } from '@/lib/highlight';

describe('splitHighlights', () => {
  it('returns plain text as a single segment', () => {
    expect(splitHighlights('sin marcas')).toEqual([{ text: 'sin marcas', highlighted: false }]);
  });

  it('marks the text between double asterisks', () => {
    expect(splitHighlights('con **React** hoy')).toEqual([
      { text: 'con ', highlighted: false },
      { text: 'React', highlighted: true },
      { text: ' hoy', highlighted: false },
    ]);
  });

  it('handles several highlights, including one at the start', () => {
    expect(splitHighlights('**AIG**, **AXA** y retail')).toEqual([
      { text: 'AIG', highlighted: true },
      { text: ', ', highlighted: false },
      { text: 'AXA', highlighted: true },
      { text: ' y retail', highlighted: false },
    ]);
  });

  it('keeps an unclosed marker as plain text', () => {
    expect(splitHighlights('bajé **70% las')).toEqual([
      { text: 'bajé **70% las', highlighted: false },
    ]);
  });
});

describe('stripHighlights', () => {
  it('removes the markers and keeps the words', () => {
    expect(stripHighlights('**6 años** dirigiendo')).toBe('6 años dirigiendo');
  });
});
