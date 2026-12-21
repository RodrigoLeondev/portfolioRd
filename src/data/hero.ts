export type SectionId = 'sobre-mi' | 'stack' | 'experiencia' | 'proyectos' | 'formacion';
import type { TrackFilter } from './navData';

export interface HeroMode {
  label: string;
  headline: string;
  subtitle: string;
  statIds: readonly string[];
  sections: readonly SectionId[];
  experienceFilter: TrackFilter;
}
