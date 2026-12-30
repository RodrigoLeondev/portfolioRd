import { useState } from 'react';
import { matchesTrackFilter } from '@/domain/tracks';
import type { Role, TrackFilter } from '@/domain/types';
import { ExperienceItem } from '@/sections/Experience/ExperienceItem';
import ExperienceSwitch from '@/sections/Experience/ExperienceSwitch';

interface ExperienceContentProps {
  roles: readonly Role[];
  filters: readonly { value: TrackFilter; label: string }[];
  initialFilter: TrackFilter;
}

export default function Content({ roles, filters, initialFilter }: ExperienceContentProps) {
  const [filter, setFilter] = useState<TrackFilter>(initialFilter);
  const [openId, setOpenId] = useState<string | null>(roles[0]?.id ?? null);

  return (
    <div className="mt-8 flex flex-col gap-8">
      <ExperienceSwitch options={filters} selectedOption={filter} onChange={setFilter} />
      <ol className="ml-3 flex flex-col gap-4 border-l border-border pl-7">
        {roles.map((role) => (
          <ExperienceItem
            key={role.id}
            role={role}
            open={openId === role.id}
            dimmed={!matchesTrackFilter(role.tracks, filter)}
            onToggle={() => setOpenId(openId === role.id ? null : role.id)}
          />
        ))}
      </ol>
    </div>
  );
}
