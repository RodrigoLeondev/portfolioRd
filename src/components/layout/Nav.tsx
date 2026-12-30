import { Download, Menu, X } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { CvDropdown } from '@/components/ui/CvDropdown';
import { navLinksFor } from '@/domain/nav';
import { useDismiss } from '@/hooks/useDismiss';
import { useMode } from '@/hooks/useMode';
import { useProfile } from '@/hooks/useProfile';

const MOBILE_MENU_ID = 'menu-movil';

function Nav() {
  const profile = useProfile();
  const { mode } = useMode();
  const links = navLinksFor(profile.nav, mode);
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useDismiss(headerRef, menuOpen, closeMenu);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md"
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <p className="text-lg font-bold">Rodrigo Leon</p>
        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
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
        <div className="flex items-center gap-1">
          <CvDropdown align="end" className="hidden sm:inline-block" />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-11 items-center justify-center rounded-lg text-foreground focus-visible:outline-2 focus-visible:outline-accent lg:hidden"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <nav
        id={MOBILE_MENU_ID}
        aria-label="Secciones (móvil)"
        hidden={!menuOpen}
        className="border-t border-border bg-background lg:hidden"
      >
        <Container className="py-3">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="flex min-h-11 w-full items-center rounded-md px-2 text-base text-foreground focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ul aria-label="Descargar CV" className="mt-3 border-t border-border pt-3 sm:hidden">
            {profile.cvs.map((cv) => (
              <li key={cv.id}>
                <a
                  href={cv.href}
                  download
                  onClick={closeMenu}
                  className="flex min-h-11 w-full items-center gap-2 rounded-md px-2 text-base text-foreground focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <Download size={18} aria-hidden="true" className="text-accent" />
                  {cv.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  );
}

export default Nav;
