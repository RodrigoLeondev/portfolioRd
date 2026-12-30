import TitleSections from '@/components/layout/TitleSections';
import { Container } from '@/components/ui/Container';
import { fullWidthProjectIds } from '@/domain/projects';
import { matchesTrackFilter } from '@/domain/tracks';
import { useMode } from '@/hooks/useMode';
import { useProfile } from '@/hooks/useProfile';
import { useSectionNumber } from '@/hooks/useSectionNumber';
import { ProjectCard } from '@/sections/Projects/ProjectCard';

export function Projects() {
  const { projects } = useProfile();
  const { mode } = useMode();
  const sectionNumber = useSectionNumber('proyectos');

  const visible = projects.items.filter((project) => matchesTrackFilter(project.tracks, mode));
  const fullWidthIds = fullWidthProjectIds(visible);

  return (
    <section
      id="proyectos"
      aria-labelledby="projects-title"
      className="scroll-mt-20 py-16 sm:py-24"
    >
      <Container>
        <TitleSections
          title="Proyectos destacados"
          numCounterSection={sectionNumber}
          id="projects-title"
        />
        <ul className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              fullWidth={fullWidthIds.has(project.id)}
            />
          ))}
        </ul>
        <p className="mt-6 font-mono text-xs text-muted">{projects.note}</p>
      </Container>
    </section>
  );
}
