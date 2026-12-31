import TitleSections from '@/components/layout/TitleSections';
import { Container } from '@/components/ui/Container';
import { useProfile } from '@/hooks/useProfile';
import { useSectionNumber } from '@/hooks/useSectionNumber';
import { CertificationCard } from '@/sections/Education/CertificationCard';
import { LanguageList } from '@/sections/Education/LanguageList';

export function Education() {
  const { education } = useProfile();
  const sectionNumber = useSectionNumber('formacion');

  return (
    <section
      id="formacion"
      aria-labelledby="education-title"
      className="scroll-mt-20 py-16 sm:py-24"
    >
      <Container>
        <TitleSections
          title="Formación y certificaciones"
          numCounterSection={sectionNumber}
          id="education-title"
          description="Formación técnica, liderazgo ágil y aprendizaje continuo."
        />
        <div className="mt-8 flex flex-col gap-4">
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {education.certifications.map((certification) => (
              <CertificationCard key={certification.title} {...certification} />
            ))}
          </ul>
          <LanguageList languages={education.languages} />
        </div>
      </Container>
    </section>
  );
}
