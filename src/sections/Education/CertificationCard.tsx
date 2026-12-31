import { Award, BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import type { Certification, CertificationStatus } from '@/domain/types';

const STATUS_LABEL: Record<CertificationStatus, string> = {
  completed: 'Completado',
  'in-progress': 'En curso',
};

export function CertificationCard({ title, issuer, date, status }: Certification) {
  const Icon = status === 'completed' ? Award : BookOpen;

  return (
    <li className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="flex size-10 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent"
        >
          <Icon className="size-5" />
        </span>
        <span className="font-mono text-xs text-muted">{date}</span>
      </div>
      <div>
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted">{issuer}</p>
      </div>
      <div className="mt-auto">
        <Badge dot={status === 'completed' ? 'filled' : 'hollow'}>{STATUS_LABEL[status]}</Badge>
      </div>
    </li>
  );
}
