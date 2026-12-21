import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Section } from '@/components/ui/Section';

function renderSection() {
  render(
    <Section id="experience" label="Career" title="Experience">
      <p>Section body</p>
    </Section>,
  );
}

describe('Section', () => {
  it('exposes a region named after its title', () => {
    renderSection();

    expect(screen.getByRole('region', { name: 'Experience' })).toBeInTheDocument();
  });

  it('renders the title as a level-2 heading', () => {
    renderSection();

    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument();
  });

  it('renders the label and its children', () => {
    renderSection();

    expect(screen.getByText('Career')).toBeInTheDocument();
    expect(screen.getByText('Section body')).toBeInTheDocument();
  });

  it('omits the label when none is given', () => {
    render(<Section id="projects" title="Projects" />);

    const region = screen.getByRole('region', { name: 'Projects' });
    expect(region).toHaveTextContent(/^Projects$/);
  });
});
