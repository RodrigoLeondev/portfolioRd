import TitleSections from '@/components/layout/TitleSections';
import { Container } from '@/components/ui/Container';
import { useMode } from '@/hooks/useMode';
import { useProfile } from '@/hooks/useProfile';
import { useSectionNumber } from '@/hooks/useSectionNumber';
import Content from '@/sections/Experience/Content';

export default function Experience() {
  const { experience } = useProfile();
  const { mode } = useMode();
  const sectionNumber = useSectionNumber('experiencia');

  return (
    <section
      id="experiencia"
      aria-labelledby="experience-title"
      className="scroll-mt-20 py-16 sm:py-24"
    >
      <Container>
        <TitleSections
          title="Experiencia"
          numCounterSection={sectionNumber}
          id="experience-title"
        />
        <Content
          key={mode}
          roles={experience.roles}
          filters={experience.filters}
          initialFilter={mode}
        />
      </Container>
    </section>
  );
}
