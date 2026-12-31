import { Badge } from '@/components/ui/Badge';
import type { Language } from '@/domain/types';

interface LanguageListProps {
  languages: readonly Language[];
}

export function LanguageList({ languages }: LanguageListProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <h3 className="font-display text-base font-semibold">Idiomas</h3>
      <ul className="flex flex-col gap-3 sm:flex-row">
        {languages.map(({ name, level }) => (
          <li
            key={name}
            className="flex items-center justify-between gap-6 rounded-lg bg-background px-4 py-3 text-sm"
          >
            <span>{name}</span>
            <Badge className="rounded-md">{level}</Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}
