import { ChevronDown } from 'lucide-react';
import { Chip } from '@/components/ui/Chip';
import type { Role } from '@/domain/types';
import { cn } from '@/lib/cn';

interface ExperienceItemProps {
  role: Role;
  open: boolean;
  dimmed: boolean;
  onToggle: () => void;
}

export function ExperienceItem({ role, open, dimmed, onToggle }: ExperienceItemProps) {
  const panelId = `exp-${role.id}`;

  return (
    <li
      data-dimmed={dimmed || undefined}
      className="group relative transition-opacity duration-200 data-dimmed:opacity-50 data-dimmed:focus-within:opacity-100 data-dimmed:hover:opacity-100"
    >
      <span
        aria-hidden
        className="absolute top-7 -left-7 size-2.5 -translate-x-1/2 rounded-full border-2 border-accent bg-background transition-colors group-data-dimmed:border-border"
      />
      <div className="rounded-xl border border-border bg-surface">
        <h3>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onToggle}
            className="flex w-full items-start justify-between gap-4 rounded-xl p-5 text-left focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span>
              <span className="block font-mono text-xs text-muted">{role.period}</span>
              <span className="mt-1 block font-display text-lg font-semibold">
                {role.title} <span className="text-accent">· {role.company}</span>
              </span>
              <span className="mt-1 block text-sm text-muted">{role.summary}</span>
            </span>
            <ChevronDown
              aria-hidden
              className={cn(
                'mt-1 size-5 shrink-0 text-muted motion-safe:transition-transform',
                open && 'rotate-180',
              )}
            />
          </button>
        </h3>
        <div
          id={panelId}
          inert={!open}
          className={cn(
            'grid motion-safe:transition-rows motion-safe:duration-200',
            open ? 'rows-expanded' : 'rows-collapsed',
          )}
        >
          <div className="overflow-hidden">
            <div className="border-t border-border px-5 py-4">
              <ul className="flex flex-col gap-2 text-sm">
                {role.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2">
                {role.tags.map((tag) => (
                  <li key={tag}>
                    <Chip>{tag}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
