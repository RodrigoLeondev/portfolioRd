import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LanguageList } from '@/sections/Education/LanguageList';

const languages = [
  { name: 'Idioma A', level: 'Nivel A' },
  { name: 'Idioma B', level: 'Nivel B' },
];

describe('LanguageList', () => {
  it('shows each language with its level', () => {
    render(<LanguageList languages={languages} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Idiomas' })).toBeInTheDocument();
    languages.forEach(({ name, level }) => {
      expect(screen.getByText(name)).toBeInTheDocument();
      expect(screen.getByText(level)).toBeInTheDocument();
    });
  });
});
