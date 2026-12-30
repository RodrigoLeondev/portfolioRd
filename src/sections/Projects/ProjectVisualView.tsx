import type { ProjectVisual } from '@/domain/types';
import { ArchitectureDiagram } from '@/sections/Projects/ArchitectureDiagram';
import { Stepper } from '@/sections/Projects/Stepper';

interface ProjectVisualViewProps {
  visual: ProjectVisual;
}

export function ProjectVisualView({ visual }: ProjectVisualViewProps) {
  switch (visual.kind) {
    case 'architecture':
      return (
        <ArchitectureDiagram
          nodes={visual.nodes}
          platform={visual.platform}
          description={visual.description}
        />
      );
    case 'stepper':
      return <Stepper label={visual.label} steps={visual.steps} />;
    case 'none':
      return null;
  }
}
