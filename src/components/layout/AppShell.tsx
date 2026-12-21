import type { ReactNode } from 'react';
import { PageBackground } from '@/components/layout/PageBackground';

interface AppShellProps {
  header?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}

export function AppShell({ header, children, footer }: AppShellProps) {
  return (
    <div className="relative isolate min-h-dvh">
      <PageBackground />
      {header}
      <main id="contenido">{children}</main>
      {footer}
    </div>
  );
}
