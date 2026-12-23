import { ChevronDown, Download } from 'lucide-react';
import { useCallback, useId, useRef, useState } from 'react';

import { buttonStyles, type ButtonSize, type ButtonVariant } from '@/components/ui/buttonStyles';
import { useDismiss } from '@/hooks/useDismiss';
import { useProfile } from '@/hooks/useProfile';
import { cn } from '@/lib/cn';

interface CvDropdownProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  align?: 'start' | 'end';
  placement?: 'bottom' | 'top';
  className?: string;
}

export function CvDropdown({
  variant = 'primary',
  size = 'md',
  align = 'start',
  placement = 'bottom',
  className,
}: CvDropdownProps) {
  const profile = useProfile();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);
  useDismiss(containerRef, open, close);

  return (
    <div
      ref={containerRef}
      className={cn('relative inline-block', className)}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) buttonRef.current?.focus();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={buttonStyles(variant, size)}
      >
        <Download size={18} aria-hidden="true" />
        <span>Descargar CV</span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={cn('transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      <ul
        id={panelId}
        hidden={!open}
        aria-label="Versiones del CV"
        className={cn(
          'animate-fade-up absolute z-40 w-64 max-w-[calc(100vw-2.5rem)] rounded-xl border border-border bg-surface p-1.5 shadow-xl',
          align === 'end' ? 'right-0' : 'left-0',
          placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
        )}
      >
        {profile.cvs.map((cv) => (
          <li key={cv.id}>
            <a
              href={cv.href}
              download
              onClick={close}
              className="flex min-h-11 flex-col justify-center rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-background"
            >
              <span className="text-sm font-medium text-foreground">{cv.label}</span>
              <span className="font-mono text-xs text-muted">{cv.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
