export type Track = 'dev' | 'ops';
export type TrackFilter = Track | 'all';

export interface NavLink {
  label: string;
  href: string;
}
