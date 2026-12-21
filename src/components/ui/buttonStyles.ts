import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'md' | 'sm';

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-[background-color,border-color,color,filter] duration-200';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-foreground hover:brightness-110',
  secondary: 'border border-border bg-surface/60 text-foreground hover:border-accent/60',
  ghost: 'text-muted hover:text-foreground',
};

const sizes: Record<ButtonSize, string> = {
  md: 'px-5 text-sm',
  sm: 'px-3.5 text-sm',
};

export function buttonStyles(
  variant: ButtonVariant = 'secondary',
  size: ButtonSize = 'md',
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}
