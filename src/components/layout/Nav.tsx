import { useRef } from 'react';
import { Container } from '../ui/Container';
import { CvDropdown } from '../ui/CvDropdown';
import { useProfile } from '@/hooks/useProfile';

function Nav() {
  const profile = useProfile();
  const headerRef = useRef<HTMLElement>(null);
  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md"
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <p className="text-lg font-bold">Rodrigo Leon</p>
        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {profile.nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-md px-3 text-sm text-muted transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <CvDropdown />
        </div>
      </Container>
    </header>
  );
}

export default Nav;
