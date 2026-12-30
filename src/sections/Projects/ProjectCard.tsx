import { Chip } from '@/components/ui/Chip';
import { isWideProject } from '@/domain/projects';
import type { Project } from '@/domain/types';
import { cn } from '@/lib/cn';
import { ProjectField } from '@/sections/Projects/ProjectField';
import { ProjectVisualView } from '@/sections/Projects/ProjectVisualView';

interface ProjectCardProps {
  project: Project;
  fullWidth: boolean;
}

export function ProjectCard({ project, fullWidth }: ProjectCardProps) {
  return (
    <li
      className={cn(
        'flex flex-col gap-6 rounded-xl border border-border bg-surface p-5 sm:p-6',
        fullWidth && 'lg:col-span-2',
      )}
    >
      <header>
        <p className="font-mono text-xs text-muted">{project.context}</p>
        <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
      </header>
      <dl className={cn('grid gap-5', isWideProject(project) && 'md:grid-cols-3')}>
        <ProjectField label="Problema">{project.problem}</ProjectField>
        <ProjectField label="Mi rol">{project.role}</ProjectField>
        <ProjectField label="Resultado">{project.result}</ProjectField>
      </dl>
      <ProjectVisualView visual={project.visual} />
      <ul className="mt-auto flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li key={tech}>
            <Chip>{tech}</Chip>
          </li>
        ))}
      </ul>
    </li>
  );
}
