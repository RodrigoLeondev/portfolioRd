import type { ReactNode } from 'react';
import { PageBackground } from '@/components/layout/PageBackground';

interface AppShellProps {
  header?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}

export function AppShell({ header, children, footer }: AppShellProps) {
  return (
    <div>
      <PageBackground />
      {header}
      <main>{children}</main>
      {footer}
    </div>
  );
}
