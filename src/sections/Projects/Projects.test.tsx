import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ModeSwitch } from '@/components/layout/ModeSwitch';
import { ModeProvider } from '@/context/ModeProvider';
import { Projects } from '@/sections/Projects/Projects';
import { staticProfileRepository } from '@/services/ProfileRepository';

const { projects } = staticProfileRepository.getProfile();

function titlesFor(track: 'dev' | 'ops') {
  return projects.items.filter((p) => p.tracks.includes(track)).map((p) => p.title);
}

function hiddenTitlesFor(track: 'dev' | 'ops') {
  return projects.items.filter((p) => !p.tracks.includes(track)).map((p) => p.title);
}

function renderProjects() {
  render(
    <ModeProvider>
      <ModeSwitch />
      <Projects />
    </ModeProvider>,
  );
}

function expectOnlyTrack(track: 'dev' | 'ops') {
  titlesFor(track).forEach((title) => {
    expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
  });
  hiddenTitlesFor(track).forEach((title) => {
    expect(screen.queryByRole('heading', { level: 3, name: title })).not.toBeInTheDocument();
  });
}

describe('Projects', () => {
  it('labels the section with its title', () => {
    renderProjects();

    expect(screen.getByRole('region', { name: /Proyectos destacados/ })).toBeInTheDocument();
  });

  it('shows only the developer projects by default', () => {
    renderProjects();

    expectOnlyTrack('dev');
    expect(screen.getByRole('region', { name: /04\s*Proyectos destacados/ })).toBeInTheDocument();
  });

  it('shows only the operations projects after switching mode', async () => {
    const user = userEvent.setup();
    renderProjects();

    await user.click(screen.getByRole('button', { name: 'Operaciones' }));

    expectOnlyTrack('ops');
    expect(screen.getByRole('region', { name: /03\s*Proyectos destacados/ })).toBeInTheDocument();
  });

  it('shows the note below the projects', () => {
    renderProjects();

    expect(screen.getByText(projects.note)).toBeInTheDocument();
  });
});
