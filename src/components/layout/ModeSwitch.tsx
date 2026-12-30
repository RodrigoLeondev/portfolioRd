import type { Track } from '@/domain/types';
import { useMode } from '@/hooks/useMode';
import { useProfile } from '@/hooks/useProfile';
import { cn } from '@/lib/cn';

const TRACKS: readonly Track[] = ['dev', 'ops'];

export function ModeSwitch() {
  const { hero } = useProfile();
  const { mode, setMode } = useMode();

  return (
    <div
      role="group"
      aria-label={hero.switchLabel}
      className="padding-top-1 padding-bottom-2 mt-4 inline-flex rounded-lg border border-border bg-surface p-1"
    >
      {TRACKS.map((track) => (
        <button
          key={track}
          type="button"
          aria-pressed={mode === track}
          onClick={() => setMode(track)}
          className={cn(
            'min-h-11 rounded-md px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent',
            mode === track
              ? 'bg-accent text-accent-foreground'
              : 'text-muted hover:text-foreground',
          )}
        >
          {hero.modes[track].label}
        </button>
      ))}
    </div>
  );
}
