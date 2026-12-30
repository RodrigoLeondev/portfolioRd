import { ModeSwitch } from '@/components/layout/ModeSwitch';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { Container } from '@/components/ui/Container';
import { CvDropdown } from '@/components/ui/CvDropdown';
import { pickStats } from '@/domain/stats';
import { useMode } from '@/hooks/useMode';
import { useProfile } from '@/hooks/useProfile';
import { CodeCard } from '@/sections/Hero/CodeCard';
import { HeroStats } from '@/sections/Hero/HeroStats';
import ProfileCard from '@/sections/Hero/ProfileCard';

export function Hero() {
  const profile = useProfile();
  const { mode } = useMode();
  const { headline, subtitle, statIds } = profile.hero.modes[mode];
  const stats = pickStats(profile.impact, statIds);

  return (
    <section id="inicio" aria-labelledby="hero-title" className="py-16 sm:py-24">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <p className="inline-flex rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted">
            {profile.availability}
          </p>
          <ModeSwitch />
          <h1
            id="hero-title"
            className="mt-2 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {headline}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{subtitle}</p>
          <div className="mt-8"></div>
          <div>
            <HeroStats stats={stats} />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <CvDropdown />
            <a href="#github" className={buttonStyles('secondary')}>
              Ver GitHub
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-6 lg:sticky lg:top-45 lg:pl-6">
          <ProfileCard
            name={profile.name}
            role={profile.role}
            location={profile.location}
            photo={profile.photo}
          />
          <CodeCard
            role={profile.role}
            stack={profile.stack.map((s) => s.title)}
            location={profile.location}
            status={profile.availability}
          />
        </div>
      </Container>
    </section>
  );
}
