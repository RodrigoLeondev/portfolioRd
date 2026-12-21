import type { Track, TrackFilter, NavLink } from './navData';
import type { HeroMode } from './hero';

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

export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  title: string;
  location: string;
  availability: string;
  email: string;
  photo: { src: string | null; alt: string };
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
  about: { title: string; body: Record<Track, string> };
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

export const profile: Profile = {
  name: 'Rodrigo Alejandro León Alanis',
  shortName: 'Rodrigo León',
  initials: 'RL',
  title: 'Full Stack Developer & Functional Lead',
  location: 'CDMX, México',
  availability: 'Disponible de inmediato · CDMX / Remoto',
  email: 'rodrigoleon.dev@gmail.com',
  photo: {
    src: null,
    alt: 'Retrato de Rodrigo León',
  },
  links: {
    github: 'https://github.com/RodrigoLeondev',
    linkedin: 'https://www.linkedin.com/in/rodrigoalejandro-leonalanis',
  },
  seo: {
    title: 'Rodrigo León · Full Stack Developer & Functional Lead',
    description:
      'Desarrollador Full Stack en CDMX: React, TypeScript, Python y Node.js. Microservicios con Kafka y gRPC en AWS, y 6 años liderando operaciones nacionales.',
  },
  nav: [
    { href: '#sobre-mi', label: 'Sobre mí' },
    { href: '#stack', label: 'Stack' },
    { href: '#experiencia', label: 'Experiencia' },
    { href: '#proyectos', label: 'Proyectos' },
    { href: '#formacion', label: 'Formación' },
    { href: '#contacto', label: 'Contacto' },
  ],
  cvs: [
    {
      id: 'dev',
      label: 'CV Desarrollador',
      description: 'Enfoque técnico · PDF',
      href: '/cv/cv-developer.pdf',
    },
    {
      id: 'ops',
      label: 'CV Operaciones',
      description: 'Enfoque operativo · PDF',
      href: '/cv/cv-operations.pdf',
    },
  ],
  hero: {
    switchLabel: 'Elegir perfil',
    modes: {
      dev: {
        label: 'Desarrollo',
        headline: 'Desarrollador Full Stack que entiende el negocio.',
        subtitle:
          'React, TypeScript, Python y Node.js. Microservicios con Kafka y gRPC, desplegados en AWS.',
        statIds: ['dev-years', 'apps', 'channels'],
        sections: ['sobre-mi', 'stack', 'experiencia', 'proyectos', 'formacion'],
        experienceFilter: 'dev',
      },
      ops: {
        label: 'Operaciones',
        headline: 'Liderazgo operativo que se vuelve sistemas.',
        subtitle:
          '6 años dirigiendo operaciones nacionales y 2+ años llevando esa visión a software.',
        statIds: ['recurrence', 'costs', 'ops-years'],
        sections: ['sobre-mi', 'experiencia', 'proyectos', 'formacion'],
        experienceFilter: 'ops',
      },
    },
    terminal: {
      typeName: 'Developer',
      variable: 'rodrigo',
      entries: [
        { key: 'role', value: 'Full Stack Developer' },
        { key: 'stack', value: ['React', 'TypeScript', 'Python'] },
        { key: 'location', value: 'CDMX, México' },
        { key: 'status', value: 'Disponible de inmediato' },
      ],
    },
  },
  impact: [
    {
      id: 'recurrence',
      tracks: ['ops'],
      prefix: '-',
      value: 70,
      suffix: '%',
      label: 'reincidencias',
    },
    {
      id: 'costs',
      tracks: ['ops'],
      prefix: '-',
      value: 40,
      suffix: '%',
      label: 'costos operativos',
    },
    { id: 'ops-years', tracks: ['ops'], value: 6, label: 'años liderando operaciones' },
    { id: 'dev-years', tracks: ['dev'], value: 2, suffix: '+', label: 'años como desarrollador' },
    {
      id: 'channels',
      tracks: ['dev'],
      value: 3,
      label: 'canales de TV operados por una plataforma propia',
    },
    { id: 'apps', tracks: ['dev'], value: 2, label: 'apps entregadas a producción' },
    { id: 'mentees', tracks: ['dev'], prefix: '~', value: 15, label: 'estudiantes mentoreados' },
  ],
  about: {
    title: 'Sobre mí',
    body: {
      dev: 'Antes de programar dirigí durante 6 años el servicio nacional de siniestros y reparaciones para aseguradoras y grandes cadenas retail. Hoy diseño microservicios y plataformas con Arquitectura Hexagonal y SOLID, y aporto visión funcional: requerimientos, prototipos, tiempos y coordinación de equipos. Scrum Master certificado.',
      ops: 'Dirigí durante 6 años el servicio nacional de siniestros y reparaciones para aseguradoras y grandes cadenas retail, con un flujo de extremo a extremo y cobertura nacional: -70% reincidencias y -40% costos operativos. Hoy llevo esa visión a software como líder funcional: requerimientos, prototipos, tiempos y coordinación de equipos. Scrum Master certificado.',
    },
  },
  stack: [
    {
      title: 'Frontend',
      items: [
        'React',
        'React Native',
        'TypeScript',
        'JavaScript',
        'Astro',
        'Tailwind',
        'Material UI',
      ],
    },
    {
      title: 'Backend',
      items: ['Python (FastAPI)', 'Node.js', 'Express', 'REST', 'gRPC', 'C# / .NET (en progreso)'],
    },
    {
      title: 'Datos y mensajería',
      items: ['PostgreSQL', 'MongoDB', 'Redis', 'Kafka', 'Protocol Buffers', 'SQLModel'],
    },
    {
      title: 'DevOps',
      items: ['Docker', 'Kubernetes', 'AWS (S3, CodeCommit)', 'GitHub Actions', 'CI/CD', 'Vercel'],
    },
    {
      title: 'Arquitectura',
      items: ['Hexagonal', 'SOLID', 'Clean Code', 'Microservicios', 'Micro Frontends', 'Scrum'],
    },
  ],
  experience: {
    filters: [
      { value: 'all', label: 'Todo' },
      { value: 'dev', label: 'Desarrollo' },
      { value: 'ops', label: 'Operaciones' },
    ],
    roles: [
      {
        id: 'muhami',
        company: 'Muhami',
        title: 'Desarrollador Full Stack',
        period: 'abr 2026 – actualidad',
        tracks: ['dev'],
        summary:
          'Plataforma de administración de programación televisiva para 3 canales y su señal satelital.',
        highlights: [
          'Backoffice y scheduling de la programación de 3 canales y su señal satelital.',
          'Microservicios en Python comunicados con Kafka y gRPC.',
          'Micro frontends en React: cada célula construye su frontend dentro de una plantilla general.',
          'Pipeline CI/CD dev → release → QA → main en AWS con Docker y Kubernetes.',
        ],
        tags: ['Python', 'Kafka', 'gRPC', 'React', 'Docker', 'Kubernetes', 'AWS'],
      },
      {
        id: 'ltp',
        company: 'LTP Global Software',
        title: 'Programador Full Stack',
        period: 'mar 2024 – mar 2026',
        tracks: ['dev', 'ops'],
        summary: '2 apps entregadas a producción, con rol técnico y funcional.',
        highlights: [
          'Sistema administrativo para aduanas de México con dashboards de focos de riesgo.',
          'App móvil de gestión de condominios en React Native.',
          'Rol funcional: requerimientos, alcance, tiempos y coordinación.',
          'Prototipo UI/UX completo en Figma.',
          'API REST con Node.js y Express.',
        ],
        tags: ['React Native', 'Node.js', 'Express', 'REST', 'Figma'],
      },
      {
        id: 'kodemia',
        company: 'Kodemia',
        title: 'Career Leader (Mentor)',
        period: 'jul 2023 – mar 2024',
        tracks: ['dev'],
        summary: 'Mentoría a ~15 estudiantes en lógica de programación y trabajo ágil.',
        highlights: [
          'Acompañamiento a ~15 estudiantes en lógica de programación.',
          'Prácticas de trabajo ágil aplicadas a sus proyectos.',
        ],
        tags: ['Mentoría', 'Lógica de programación', 'Agile'],
      },
      {
        id: 'service-center',
        company: 'Service Center',
        title: 'Gerente Operativo',
        period: 'sept 2017 – oct 2023',
        tracks: ['ops'],
        summary:
          'Seguimiento integral de siniestros y reparaciones para aseguradoras y retail, con cobertura nacional.',
        highlights: [
          "Cuentas AIG, ACA y retail: Walmart, Costco, Sam's, Best Buy, Amazon y otras.",
          'Cobertura nacional con un flujo de extremo a extremo.',
          '-70% reincidencias y -40% costos operativos.',
        ],
        tags: ['Operaciones', 'Aseguradoras', 'Retail', 'Cobertura nacional'],
      },
    ],
  },
  projects: {
    note: 'Código y demos disponibles bajo solicitud',
    items: [
      {
        id: 'tv-scheduling',
        title: 'Plataforma de programación televisiva',
        context: 'Muhami · 2026',
        problem:
          'Tres canales y su señal satelital necesitaban administrar su programación, backoffice y scheduling, desde una sola plataforma.',
        role: 'Desarrollador Full Stack dentro de una célula: microservicios en Python con Kafka y gRPC, y micro frontends en React sobre una plantilla general.',
        result:
          'Plataforma propia que opera la programación de 3 canales, con pipeline CI/CD dev → release → QA → main.',
        stack: ['React', 'Python', 'Kafka', 'gRPC', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS'],
        tracks: ['dev'],
        visual: {
          kind: 'architecture',
          platform: 'Docker · Kubernetes · AWS',
          description:
            'Los micro frontends en React consumen un API gateway que enruta hacia microservicios en Python. Los servicios se comunican con Kafka y gRPC y persisten en PostgreSQL. Todo se despliega con Docker y Kubernetes en AWS.',
          nodes: [
            { title: 'React', caption: 'micro frontends' },
            { title: 'API Gateway', caption: 'enrutamiento' },
            { title: 'Python', caption: 'microservicios' },
            { title: 'Kafka · gRPC', caption: 'eventos y RPC' },
            { title: 'PostgreSQL', caption: 'persistencia' },
          ],
        },
      },
      {
        id: 'customs-admin',
        title: 'Sistema administrativo para aduanas',
        context: 'LTP Global Software · 2024 – 2026',
        problem:
          'La operación aduanera necesitaba un sistema administrativo con visibilidad clara sobre sus focos de riesgo.',
        role: 'Programador Full Stack y líder funcional: requerimientos, alcance, tiempos, prototipo UI/UX en Figma y API REST.',
        result: 'Aplicación entregada a producción con dashboards de focos de riesgo.',
        stack: ['Node.js', 'Express', 'REST', 'Figma'],
        tracks: ['dev', 'ops'],
        visual: { kind: 'none' },
      },
      {
        id: 'claims-flow',
        title: 'Flujo operativo de siniestros',
        context: 'Service Center · 2017 – 2023',
        problem:
          'El servicio nacional de siniestros y reparaciones para aseguradoras y cadenas retail requería un seguimiento integral, de extremo a extremo.',
        role: 'Gerente Operativo: diseño y seguimiento del flujo completo con cobertura nacional.',
        result: '-70% reincidencias y -40% costos operativos.',
        stack: ['Operaciones', 'Procesos', 'Aseguradoras', 'Retail'],
        tracks: ['ops'],
        visual: {
          kind: 'stepper',
          label: 'Etapas del flujo de siniestros',
          steps: [
            'Recepción',
            'Alta en portal',
            'Técnico',
            'Diagnóstico',
            'Presupuesto',
            'Piezas',
            'Reparación o indemnización',
            'Entrega',
          ],
        },
      },
    ],
  },
  education: {
    certifications: [
      { title: 'Scrum Master Certified', issuer: 'ScrumStudy', date: '2024' },
      { title: 'Desarrollo Web Full Stack', issuer: 'Kodemia', date: '2023' },
      { title: 'ITIL v4', issuer: 'Certificación', date: 'En curso' },
    ],
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Técnico' },
    ],
  },
  contact: {
    headline: '¿Hablamos?',
    body: 'Disponible de inmediato para roles Full Stack o de liderazgo funcional, en CDMX o remoto.',
  },
  footer: 'Diseñado y construido por Rodrigo León',
};
