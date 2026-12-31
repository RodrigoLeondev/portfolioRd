import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ModeSwitch } from '@/components/layout/ModeSwitch';
import { ModeProvider } from '@/context/ModeProvider';
import { Education } from '@/sections/Education/Education';
import { staticProfileRepository } from '@/services/ProfileRepository';

const { education } = staticProfileRepository.getProfile();

function renderEducation() {
  render(
    <ModeProvider>
      <ModeSwitch />
      <Education />
    </ModeProvider>,
  );
}

describe('Education', () => {
  it('numbers the section by the active mode', async () => {
    const user = userEvent.setup();
    renderEducation();

    expect(
      screen.getByRole('region', { name: /05\s*Formación y certificaciones/ }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Operaciones' }));

    expect(
      screen.getByRole('region', { name: /04\s*Formación y certificaciones/ }),
    ).toBeInTheDocument();
  });

  it('shows every certification and the languages card', () => {
    renderEducation();

    const headings = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);

    expect(headings).toEqual([...education.certifications.map((c) => c.title), 'Idiomas']);
  });
});
