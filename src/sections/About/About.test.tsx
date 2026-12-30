import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ModeSwitch } from '@/components/layout/ModeSwitch';
import { ModeProvider } from '@/context/ModeProvider';
import { stripHighlights } from '@/lib/highlight';
import { About } from '@/sections/About/About';
import { staticProfileRepository } from '@/services/ProfileRepository';

const { about } = staticProfileRepository.getProfile();

// Los párrafos tienen marcas **…** y el texto queda repartido entre <strong>: se compara el <p> completo.
function paragraphMatcher(paragraph: string) {
  const expected = stripHighlights(paragraph);
  return (_content: string, element: Element | null) =>
    element?.tagName === 'P' && element.textContent === expected;
}

function renderAbout() {
  render(
    <ModeProvider>
      <ModeSwitch />
      <About />
    </ModeProvider>,
  );
}

describe('About', () => {
  it('renders the section title as a level-2 heading', () => {
    renderAbout();

    expect(screen.getByRole('heading', { level: 2, name: about.title })).toBeInTheDocument();
  });

  it('shows the developer paragraphs by default', () => {
    renderAbout();

    about.body.dev.forEach((paragraph) => {
      expect(screen.getByText(paragraphMatcher(paragraph))).toBeInTheDocument();
    });
  });

  it('switches the text when the user picks Operaciones', async () => {
    const user = userEvent.setup();
    renderAbout();

    await user.click(screen.getByRole('button', { name: 'Operaciones' }));

    about.body.ops.forEach((paragraph) => {
      expect(screen.getByText(paragraphMatcher(paragraph))).toBeInTheDocument();
    });
    about.body.dev.forEach((paragraph) => {
      expect(screen.queryByText(paragraphMatcher(paragraph))).not.toBeInTheDocument();
    });
  });

  it('highlights the key terms of the paragraphs', () => {
    renderAbout();

    const term = screen.getByText('React Native');

    expect(term.tagName).toBe('STRONG');
  });
});
