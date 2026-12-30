import TitleSections from '@/components/layout/TitleSections';
import { Container } from '@/components/ui/Container';
import { useProfile } from '@/hooks/useProfile';
import { useMode } from '@/hooks/useMode';
import { useSectionNumber } from '@/hooks/useSectionNumber';
import { StackGroup } from '@/sections/Stack/StackGroup';

export default function Stack() {
  const stackGroups = useProfile().stack;
  const { mode } = useMode();
  const sectionNumber = useSectionNumber('stack');

  if (mode !== 'dev') return null;

  return (
    <Container className="py-16 sm:py-24" aria-labelledby="stack-title">
      <TitleSections title="Stack" numCounterSection={sectionNumber} id="stack-title" />
      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {stackGroups.map((group) => (
          <StackGroup key={group.title} {...group} />
        ))}
      </ul>
    </Container>
  );
}
