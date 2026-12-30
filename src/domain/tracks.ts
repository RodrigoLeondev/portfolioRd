import type { Track, TrackFilter } from '@/domain/types';

export function matchesTrackFilter(tracks: readonly Track[], filter: TrackFilter): boolean {
  return filter === 'all' || tracks.includes(filter);
}
