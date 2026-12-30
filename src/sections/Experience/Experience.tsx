import TitleSections from '@/components/layout/TitleSections';
import { Container } from '@/components/ui/Container';
import { useProfile } from '@/hooks/useProfile';
import Content from '@/sections/Experience/Content';

export default function Experience() {
  const { experience } = useProfile();

  return (
    <section
      id="experiencia"
      aria-labelledby="experience-title"
      className="scroll-mt-20 py-16 sm:py-24"
    >
      <Container>
        <TitleSections title="Experiencia" numCounterSection="03" id="experience-title" />
        <Content roles={experience.roles} filters={experience.filters} initialFilter="all" />
      </Container>
    </section>
  );
}
