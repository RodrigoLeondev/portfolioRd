import TitleSections from '@/components/layout/TitleSections';
import { Container } from '@/components/ui/Container';
import { useMode } from '@/hooks/useMode';
import { useProfile } from '@/hooks/useProfile';

export function About() {
  const profile = useProfile();
  const { mode } = useMode();

  return (
    <Container className="py-16 sm:py-24" aria-labelledby="about-title">
      <TitleSections title={profile.about.title} numCounterSection="01" id="about-title" />
      <div className="mt-8 text-lg text-gray-700 dark:text-gray-300">
        {profile.about.body[mode].map((paragraph, index) => (
          <p key={index} className="mb-4">
            {paragraph}
          </p>
        ))}
      </div>
    </Container>
  );
}
