import type { TrackFilter } from '@/domain/types';
import { cn } from '@/lib/cn';

interface FilterOption {
  value: TrackFilter;
  label: string;
}

interface ExperienceSwitchProps {
  options: readonly FilterOption[];
  selectedOption: TrackFilter;
  onChange: (value: TrackFilter) => void;
}

export default function ExperienceSwitch({
  options,
  selectedOption,
  onChange,
}: ExperienceSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Resaltar experiencia por perfil"
      className="flex w-full rounded-lg border border-border bg-surface p-0.5 lg:w-1/3"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={selectedOption === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            'min-h-11 flex-1 rounded-md px-4 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-accent',
            selectedOption === option.value
              ? 'bg-accent font-semibold text-accent-foreground'
              : 'text-muted hover:text-foreground',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
