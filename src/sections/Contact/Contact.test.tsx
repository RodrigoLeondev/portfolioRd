import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Contact } from '@/sections/Contact/Contact';
import { staticProfileRepository } from '@/services/ProfileRepository';

const { contact, email, links } = staticProfileRepository.getProfile();

describe('Contact', () => {
  it('labels the section with the headline', () => {
    render(<Contact />);

    expect(screen.getByRole('region', { name: contact.headline })).toBeInTheDocument();
    expect(screen.getByText(contact.body)).toBeInTheDocument();
  });

  it('exposes the email as a mailto link', () => {
    render(<Contact />);

    expect(screen.getByRole('link', { name: email })).toHaveAttribute('href', `mailto:${email}`);
  });

  it('opens LinkedIn and GitHub in a new tab', () => {
    render(<Contact />);

    const linkedin = screen.getByRole('link', { name: /LinkedIn/ });
    const github = screen.getByRole('link', { name: /GitHub/ });

    expect(linkedin).toHaveAttribute('href', links.linkedin);
    expect(github).toHaveAttribute('href', links.github);
    expect(linkedin).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('target', '_blank');
  });

  it('offers the copy email button', () => {
    render(<Contact />);

    expect(screen.getByRole('button', { name: 'Copiar correo' })).toBeInTheDocument();
  });
});
