import type { ReactNode } from 'react';

interface ProjectFieldProps {
  label: string;
  children: ReactNode;
}

export function ProjectField({ label, children }: ProjectFieldProps) {
  return (
    <div>
      <dt className="font-mono text-xs tracking-widest text-accent uppercase">{label}</dt>
      <dd className="mt-2 text-sm leading-6">{children}</dd>
    </div>
  );
}
