import TitleSections from '@/components/layout/TitleSections';
import { Container } from '@/components/ui/Container';
import { HighlightedText } from '@/components/ui/HighlightedText';
import { useMode } from '@/hooks/useMode';
import { useProfile } from '@/hooks/useProfile';
import { useSectionNumber } from '@/hooks/useSectionNumber';

export function About() {
  const profile = useProfile();
  const { mode } = useMode();
  const sectionNumber = useSectionNumber('sobre-mi');

  return (
    <Container className="py-16 text-center sm:py-24 lg:text-left" aria-labelledby="about-title">
      <TitleSections
        title={profile.about.title}
        numCounterSection={sectionNumber}
        id="about-title"
      />
      <div className="mx-auto mt-8 max-w-3xl text-lg text-gray-700 lg:mx-0 dark:text-gray-300">
        {profile.about.body[mode].map((paragraph, index) => (
          <p key={index} className="mb-4">
            <HighlightedText text={paragraph} />
          </p>
        ))}
      </div>
    </Container>
  );
}
