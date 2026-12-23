import { ModeSwitch } from '@/components/layout/ModeSwitch';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { Container } from '@/components/ui/Container';
import { CvDropdown } from '@/components/ui/CvDropdown';
import { useMode } from '@/hooks/useMode';
import { useProfile } from '@/hooks/useProfile';

export function Hero() {
  const { shortName, availability, hero } = useProfile();
  const { mode } = useMode();
  const { headline, subtitle } = hero.modes[mode];

  return (
    <section id="inicio" aria-labelledby="hero-title" className="py-16 sm:py-24">
      <Container>
        <p className="inline-flex rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted">
          {availability}
        </p>
        <p className="mt-6 font-mono text-sm text-accent">{shortName}</p>
        <ModeSwitch />
        <h1
          id="hero-title"
          className="mt-2 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          {headline}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{subtitle}</p>
        <div className="mt-8"></div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <CvDropdown />
          <a href="#contacto" className={buttonStyles('secondary')}>
            Contactar
          </a>
        </div>
      </Container>
    </section>
  );
}
