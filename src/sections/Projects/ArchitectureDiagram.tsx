import { ArrowRight } from 'lucide-react';
import { Fragment } from 'react';
import type { DiagramNode } from '@/domain/types';

interface ArchitectureDiagramProps {
  nodes: readonly DiagramNode[];
  platform: string;
  description: string;
}

export function ArchitectureDiagram({ nodes, platform, description }: ArchitectureDiagramProps) {
  return (
    <figure className="flex flex-col gap-3">
      <div className="rounded-xl border border-border bg-background p-4">
        <p className="font-mono text-xs text-muted">{platform}</p>
        <div className="mt-3 rounded-xl border border-dashed border-border p-4">
          <ol className="flex flex-col gap-2 md:flex-row md:items-center">
            {nodes.map((node, index) => (
              <Fragment key={node.title}>
                {index > 0 && (
                  <li aria-hidden="true" className="flex justify-center">
                    <ArrowRight className="size-4 shrink-0 rotate-90 text-accent md:rotate-0" />
                  </li>
                )}
                <li className="min-w-0 flex-1 rounded-lg border border-border bg-surface p-3 text-center">
                  <p className="font-mono text-sm font-medium">{node.title}</p>
                  <p className="font-mono text-xs text-muted">{node.caption}</p>
                </li>
              </Fragment>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="font-mono text-xs text-muted">{description}</figcaption>
    </figure>
  );
}
