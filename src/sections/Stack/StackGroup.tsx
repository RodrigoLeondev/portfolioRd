import { Chip } from '@/components/ui/Chip';
import type { StackGroup as StackGroupData } from '@/domain/types';
import { cn } from '@/lib/cn';

export function StackGroup({ title, items, wide = false }: StackGroupData) {
  return (
    <li
      className={cn(
        'flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 sm:p-6',
        wide ? 'lg:col-span-3' : 'lg:col-span-2',
      )}
    >
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item}>
            <Chip>{item}</Chip>
          </li>
        ))}
      </ul>
    </li>
  );
}
