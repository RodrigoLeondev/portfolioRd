export type Track = 'dev' | 'ops';
export type TrackFilter = Track | 'all';
export type SectionId = 'sobre-mi' | 'stack' | 'experiencia' | 'proyectos' | 'formacion';

export interface NavLink {
  label: string;
  href: string;
  mode?: Track;
}

export interface HeroMode {
  label: string;
  headline: string;
  subtitle: string;
  statIds: readonly string[];
  sections: readonly SectionId[];
  experienceFilter: TrackFilter;
}

export interface CvFile {
  id: Track;
  label: string;
  description: string;
  href: string;
}

export interface Stat {
  id: string;
  tracks: readonly Track[];
  prefix?: string;
  value: number;
  suffix?: string;
  label: string;
}

export interface TerminalEntry {
  key: string;
  value: string | readonly string[];
}

export interface StackGroup {
  title: string;
  items: readonly string[];
  wide?: boolean;
}

export interface Role {
  id: string;
  company: string;
  title: string;
  period: string;
  tracks: readonly Track[];
  summary: string;
  highlights: readonly string[];
  tags: readonly string[];
}

export interface DiagramNode {
  title: string;
  caption: string;
}

export type ProjectVisual =
  | { kind: 'architecture'; nodes: readonly DiagramNode[]; platform: string; description: string }
  | { kind: 'stepper'; label: string; steps: readonly string[] }
  | { kind: 'none' };

export interface Project {
  id: string;
  title: string;
  context: string;
  problem: string;
  role: string;
  result: string;
  stack: readonly string[];
  tracks: readonly Track[];
  visual: ProjectVisual;
}

export type CertificationStatus = 'completed' | 'in-progress';

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  status: CertificationStatus;
}

export interface Language {
  name: string;
  level: string;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  role: string;
  location: string;
  availability: string;
  email: string;
  photo: { src: string; alt: string };
  links: { github: string; linkedin: string };
  seo: { title: string; description: string };
  nav: readonly NavLink[];
  cvs: readonly CvFile[];
  hero: {
    switchLabel: string;
    modes: Record<Track, HeroMode>;
    terminal: { typeName: string; variable: string; entries: readonly TerminalEntry[] };
  };
  impact: readonly Stat[];
  about: { title: string; body: Record<Track, string[]> };
  stack: readonly StackGroup[];
  experience: {
    filters: readonly { value: TrackFilter; label: string }[];
    roles: readonly Role[];
  };
  projects: { note: string; items: readonly Project[] };
  education: {
    certifications: readonly Certification[];
    languages: readonly Language[];
  };
  contact: { headline: string; body: string };
  footer: string;
}
