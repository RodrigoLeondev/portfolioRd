# Guía: construir "Proyectos destacados"

Ajustada a tu `domain/types.ts` real (`Project`, `ProjectVisual`, `DiagramNode`, `Profile.projects`, `SectionId`). Antes de empezar, el layout, la Navbar, el `ModeContext`, `useProfile` y `Chip` deben estar listos. Si ya hiciste la guía de Experiencia, también tendrás `domain/tracks.ts` (`matchesTrack`); aquí lo reutilizamos.

## 1. Cómo se lee el diseño

Con tus dos capturas, el diseño tiene tres reglas:

```text
MODO OPERACIONES (lg)                    MODO DESARROLLO (lg)
03                                       04
Proyectos destacados                     Proyectos destacados
┌────────────────┬────────────────┐      ┌──────────────────────────────────┐
│ LTP            │ Service Center │      │ Muhami  (ancho completo)         │
│ Problema       │ Problema       │      │ Problema │ Mi rol │ Resultado    │
│ Mi rol         │ Mi rol         │      │ ┌─ Docker · Kubernetes · AWS ──┐ │
│ Resultado      │ Resultado      │      │ │ [React]→[Gateway]→[Python]…  │ │
│                │ ○─○─○─○  stepper│     │ └──────────────────────────────┘ │
│ [tags]         │ [tags]         │      │ [tags]                           │
└────────────────┴────────────────┘      ├──────────────────────────────────┤
                                         │ LTP (ancho completo, apilado)    │
                                         └──────────────────────────────────┘
                                         Código y demos disponibles bajo solicitud
```

1. **Cada modo muestra solo sus proyectos.** Se filtra por `project.tracks` (Muhami y LTP en Desarrollo; LTP y Service Center en Operaciones). A diferencia de Experiencia, aquí **se ocultan**, no se atenúan.
2. **El visual define la forma de la tarjeta.** Un proyecto con visual `architecture` ocupa todo el ancho y muestra Problema, Mi rol y Resultado en **3 columnas**. Los demás ocupan media columna y apilan los campos. Un `stepper` (Service Center) va debajo del resultado.
3. **El número de la etiqueta cambia con el modo:** `04` en Desarrollo y `03` en Operaciones, porque Operaciones no tiene Stack. Sale de la posición de la sección en `hero.modes[mode].sections` (ver 4.1).

Detalle de la rejilla: si queda **una** tarjeta de media columna sola (LTP en Desarrollo), ocupa el ancho completo, como en tu captura.

## 2. Archivos

```text
src/domain/sections.ts                 getSectionNumber (función pura)
src/hooks/useSectionNumber.ts          número de sección según el modo
src/sections/
├─ Projects.tsx                        Section + filtro + rejilla + nota
└─ projects/
   ├─ layout.ts                        isWideProject
   ├─ ProjectCard.tsx
   ├─ ProjectField.tsx                 etiqueta cian + texto
   ├─ ProjectVisualView.tsx            elige el visual según su tipo
   ├─ ArchitectureDiagram.tsx
   └─ Stepper.tsx
src/data/profile.ts                    (revisa projects)
```

**No hace falta tocar `types.ts`.** Ya tienes el tipo `ProjectVisual` como unión de `architecture`, `stepper` y `none`.

**Orden de construcción:** `getSectionNumber` → `useSectionNumber` → `Stepper` → `ArchitectureDiagram` → `ProjectVisualView` → `ProjectField` → `layout.ts` → `ProjectCard` → `Projects` → pruebas.

## 3. Supuestos (los que dependen de tu código)

- `useProfile()` devuelve el `Profile` completo (`projects`, `hero`).
- `useMode()` devuelve `{ mode }` con `mode: Track` (`'dev'` o `'ops'`).
- `matchesTrack` existe en `@/domain/tracks`. Si aún no lo creaste, es esto:

```ts
import type { Track, TrackFilter } from './types';

export function matchesTrack(tracks: readonly Track[], filter: TrackFilter): boolean {
  return filter === 'all' || tracks.includes(filter);
}
```

- `Chip` y `Section` son los de las guías anteriores.
- El título "Proyectos destacados" no está en tus datos (`projects` solo trae `note` e `items`), así que va escrito en el componente. Si lo quieres en `profile.ts` como `about.title`, es un campo nuevo `projects.title` y lo propones a Claude Code.

## 4. Código

### 4.1 Número de sección según el modo

`domain/sections.ts` (lógica pura):

```ts
import type { SectionId } from './types';

export function getSectionNumber(sections: readonly SectionId[], id: SectionId): string {
  const index = sections.indexOf(id);
  return index === -1 ? '' : String(index + 1).padStart(2, '0');
}
```

`hooks/useSectionNumber.ts`:

```ts
import { useMode } from '@/context/ModeContext';
import { getSectionNumber } from '@/domain/sections';
import type { SectionId } from '@/domain/types';
import { useProfile } from '@/hooks/useProfile';

export function useSectionNumber(id: SectionId): string {
  const { hero } = useProfile();
  const { mode } = useMode();
  return getSectionNumber(hero.modes[mode].sections, id);
}
```

**Importante:** las guías de Experiencia, Stack y About escribían el número a mano (`label="03"`, `"02"`). Con esto deben usar `label={useSectionNumber('experiencia')}` (guárdalo en una constante dentro del componente, porque es un hook), y así los números siempre coinciden con las secciones que el modo muestra.

### 4.2 `sections/projects/Stepper.tsx`

Un `ol` con una etiqueta accesible. El número `01`, `02`… es visual, por eso va con `aria-hidden`: la lista ya comunica el orden.

```tsx
interface StepperProps {
  label: string;
  steps: readonly string[];
}

export function Stepper({ label, steps }: StepperProps) {
  return (
    <ol aria-label={label} className="grid grid-cols-2 gap-y-5 sm:grid-cols-4">
      {steps.map((step, index) => (
        <li
          key={step}
          className="before:bg-border relative pt-5 pr-3 before:absolute before:top-1 before:right-0 before:left-3 before:h-px"
        >
          <span
            aria-hidden
            className="border-accent bg-surface absolute top-0 left-0 size-2.5 rounded-full border"
          />
          <span aria-hidden className="text-accent block font-mono text-xs">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="mt-1 block text-sm">{step}</span>
        </li>
      ))}
    </ol>
  );
}
```

La línea es un pseudoelemento que cruza cada celda; el círculo se dibuja encima porque va después en el DOM.

### 4.3 `sections/projects/ArchitectureDiagram.tsx`

Una `figure` con la caja de plataforma, el recuadro punteado y los nodos con flechas. En móvil los nodos se apilan y las flechas giran hacia abajo.

```tsx
import { ArrowRight } from 'lucide-react';
import { Fragment } from 'react';
import type { DiagramNode } from '@/domain/types';

interface ArchitectureDiagramProps {
  nodes: readonly DiagramNode[];
  platform: string;
  description: string;
}

export function ArchitectureDiagram({ nodes, platform, description }: ArchitectureDiagramProps) {
  return (
    <figure className="flex flex-col gap-3">
      <div className="border-border bg-background rounded-xl border p-4">
        <p className="text-muted font-mono text-xs">{platform}</p>
        <div className="border-border mt-3 rounded-xl border border-dashed p-4">
          <ol className="flex flex-col gap-2 md:flex-row md:items-center">
            {nodes.map((node, index) => (
              <Fragment key={node.title}>
                {index > 0 && (
                  <li aria-hidden className="flex justify-center">
                    <ArrowRight className="text-accent size-4 shrink-0 rotate-90 md:rotate-0" />
                  </li>
                )}
                <li className="border-border bg-surface min-w-0 flex-1 rounded-lg border px-3 py-3 text-center">
                  <p className="font-mono text-sm font-medium">{node.title}</p>
                  <p className="text-muted font-mono text-xs">{node.caption}</p>
                </li>
              </Fragment>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="text-muted font-mono text-xs">{description}</figcaption>
    </figure>
  );
}
```

Las flechas van en `li` con `aria-hidden` para que el lector de pantalla cuente solo los cinco nodos reales.

### 4.4 `sections/projects/ProjectVisualView.tsx`

Elige el visual según `kind`. Como `ProjectVisual` es una unión, TypeScript te obliga a cubrir todos los casos: si algún día agregas un tipo nuevo, el compilador te avisa aquí.

```tsx
import type { ProjectVisual } from '@/domain/types';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { Stepper } from './Stepper';

interface ProjectVisualViewProps {
  visual: ProjectVisual;
}

export function ProjectVisualView({ visual }: ProjectVisualViewProps) {
  switch (visual.kind) {
    case 'architecture':
      return (
        <ArchitectureDiagram
          nodes={visual.nodes}
          platform={visual.platform}
          description={visual.description}
        />
      );
    case 'stepper':
      return <Stepper label={visual.label} steps={visual.steps} />;
    case 'none':
      return null;
  }
}
```

### 4.5 `sections/projects/ProjectField.tsx`

```tsx
import type { ReactNode } from 'react';

interface ProjectFieldProps {
  label: string;
  children: ReactNode;
}

export function ProjectField({ label, children }: ProjectFieldProps) {
  return (
    <div>
      <dt className="text-accent font-mono text-xs tracking-widest uppercase">{label}</dt>
      <dd className="mt-2 text-sm leading-6">{children}</dd>
    </div>
  );
}
```

### 4.6 `sections/projects/layout.ts`

Una sola regla, usada por la tarjeta y por la rejilla: "proyecto ancho = tiene diagrama de arquitectura".

```ts
import type { Project } from '@/domain/types';

export function isWideProject(project: Project): boolean {
  return project.visual.kind === 'architecture';
}
```

### 4.7 `sections/projects/ProjectCard.tsx`

`mt-auto` en las etiquetas las empuja al fondo, así en la fila de dos tarjetas quedan alineadas aunque una sea más corta (como en tu captura de Operaciones).

```tsx
import { Chip } from '@/components/ui/Chip';
import type { Project } from '@/domain/types';
import { cn } from '@/lib/cn';
import { isWideProject } from './layout';
import { ProjectField } from './ProjectField';
import { ProjectVisualView } from './ProjectVisualView';

interface ProjectCardProps {
  project: Project;
  fullWidth: boolean;
}

export function ProjectCard({ project, fullWidth }: ProjectCardProps) {
  return (
    <li
      className={cn(
        'border-border bg-surface flex flex-col gap-6 rounded-xl border p-5 sm:p-6',
        fullWidth && 'lg:col-span-2',
      )}
    >
      <header>
        <p className="text-muted font-mono text-xs">{project.context}</p>
        <h3 className="font-display mt-2 text-xl font-semibold">{project.title}</h3>
      </header>
      <dl className={cn('grid gap-5', isWideProject(project) && 'md:grid-cols-3')}>
        <ProjectField label="Problema">{project.problem}</ProjectField>
        <ProjectField label="Mi rol">{project.role}</ProjectField>
        <ProjectField label="Resultado">{project.result}</ProjectField>
      </dl>
      <ProjectVisualView visual={project.visual} />
      <ul className="mt-auto flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li key={tech}>
            <Chip>{tech}</Chip>
          </li>
        ))}
      </ul>
    </li>
  );
}
```

### 4.8 `sections/Projects.tsx`

Filtra por modo y decide quién ocupa el ancho completo: los de arquitectura, y la tarjeta de media columna que quede sola.

```tsx
import { Section } from '@/components/ui/Section';
import { useMode } from '@/context/ModeContext';
import { matchesTrack } from '@/domain/tracks';
import { useProfile } from '@/hooks/useProfile';
import { useSectionNumber } from '@/hooks/useSectionNumber';
import { isWideProject } from './projects/layout';
import { ProjectCard } from './projects/ProjectCard';

export function Projects() {
  const { projects } = useProfile();
  const { mode } = useMode();
  const number = useSectionNumber('proyectos');

  const visible = projects.items.filter((project) => matchesTrack(project.tracks, mode));
  const halves = visible.filter((project) => !isWideProject(project));
  const orphanId = halves.length % 2 === 1 ? halves[halves.length - 1]?.id : undefined;

  return (
    <Section id="proyectos" label={number} title="Proyectos destacados">
      <ul className="grid gap-4 lg:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            fullWidth={isWideProject(project) || project.id === orphanId}
          />
        ))}
      </ul>
      <p className="text-muted mt-6 font-mono text-xs">{projects.note}</p>
    </Section>
  );
}
```

`halves[halves.length - 1]?.id` lleva el `?` por `noUncheckedIndexedAccess`. El id `proyectos` coincide con tu `SectionId`.

### 4.9 `data/profile.ts`: revisa tus datos

La estructura ya existe. Con tus capturas, Muhami queda así (los demás proyectos siguen el mismo patrón):

```ts
projects: {
  note: 'Código y demos disponibles bajo solicitud',
  items: [
    {
      id: 'muhami',
      title: 'Plataforma de programación televisiva',
      context: 'Muhami · 2026',
      problem: 'Tres canales y su señal satelital necesitaban administrar su programación, backoffice y scheduling, desde una sola plataforma.',
      role: 'Desarrollador Full Stack dentro de una célula: microservicios en Python con Kafka y gRPC, y micro frontends en React sobre una plantilla general.',
      result: 'Plataforma propia que opera la programación de 3 canales, con pipeline CI/CD dev → release → QA → main.',
      stack: ['React', 'Python', 'Kafka', 'gRPC', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS'],
      tracks: ['dev'],
      visual: {
        kind: 'architecture',
        platform: 'Docker · Kubernetes · AWS',
        description: 'Arquitectura de alto nivel',
        nodes: [
          { title: 'React', caption: 'micro frontends' },
          { title: 'API Gateway', caption: 'enrutamiento' },
          { title: 'Python', caption: 'microservicios' },
          { title: 'Kafka · gRPC', caption: 'eventos y RPC' },
          { title: 'PostgreSQL', caption: 'persistencia' },
        ],
      },
    },
    // LTP: tracks ['dev', 'ops'], visual { kind: 'none' }
    // Service Center: tracks ['ops'], visual { kind: 'stepper', label: 'Flujo operativo de un siniestro',
    //   steps: ['Recepción', 'Alta en portal', 'Técnico', 'Diagnóstico', 'Presupuesto', 'Piezas', 'Reparación o indemnización', 'Entrega'] }
  ],
},
```

Revisa dos cosas: (1) el resultado de Muhami dice que "opera la programación de 3 canales"; déjalo solo si es cierto hoy, y no agregues cifras que no puedas respaldar. (2) El diagrama menciona API Gateway, PostgreSQL, Docker y Kubernetes; es el mismo aviso que en Stack: déjalos si los usas en ese proyecto, porque un reclutador técnico preguntará por el diagrama.

## 5. Pruebas mínimas

`domain/sections.test.ts`:

```ts
it('devuelve la posición de la sección con dos dígitos', () => {
  const sections = ['sobre-mi', 'experiencia', 'proyectos'] as const;
  expect(getSectionNumber(sections, 'proyectos')).toBe('03');
  expect(getSectionNumber(sections, 'stack')).toBe('');
});
```

`Stepper.test.tsx`:

```tsx
it('muestra los pasos como lista ordenada con nombre accesible', () => {
  render(<Stepper label="Flujo del siniestro" steps={['Recepción', 'Entrega']} />);

  const list = screen.getByRole('list', { name: 'Flujo del siniestro' });
  expect(within(list).getAllByRole('listitem')).toHaveLength(2);
});
```

`ArchitectureDiagram.test.tsx`: renderiza con tres nodos y comprueba que `getAllByRole('listitem')` devuelve tres (las flechas no cuentan por `aria-hidden`) y que se ve la descripción.

`Projects.test.tsx` (con `ModeProvider` y el proveedor del perfil, como en el Hero):

```tsx
it('muestra solo los proyectos del modo activo', async () => {
  const user = userEvent.setup();
  render(
    <ModeProvider>
      <ModeSwitch />
      <Projects />
    </ModeProvider>,
  );

  // Modo inicial: Desarrollo
  expect(screen.getByText('Plataforma de programación televisiva')).toBeInTheDocument();
  expect(screen.queryByText('Flujo operativo de siniestros')).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Operaciones' }));

  expect(screen.getByText('Flujo operativo de siniestros')).toBeInTheDocument();
  expect(screen.queryByText('Plataforma de programación televisiva')).not.toBeInTheDocument();
});
```

Ajusta los títulos si tus datos de prueba usan otros textos.

## 6. Verificación

- [ ] **Desarrollo:** Muhami (ancho completo, 3 columnas, diagrama) y LTP (ancho completo, campos apilados). **Operaciones:** LTP y Service Center lado a lado, con el stepper de 8 pasos.
- [ ] El número de la etiqueta es `04` en Desarrollo y `03` en Operaciones.
- [ ] Las etiquetas (chips) quedan alineadas al fondo en las dos tarjetas de Operaciones.
- [ ] 1440 y 1024 px: dos columnas donde corresponde. 768 y 360 px: una columna, sin scroll horizontal.
- [ ] En móvil, el diagrama apila los nodos y las flechas apuntan hacia abajo. El stepper pasa a 2 columnas.
- [ ] Teclado: no hay nada enfocable dentro de las tarjetas (son informativas); el lector de pantalla anuncia el diagrama como lista de 5 nodos y el stepper con su nombre.
- [ ] Un `h2` y un `h3` por proyecto, sin saltos de nivel.
- [ ] La nota "Código y demos disponibles bajo solicitud" se ve debajo de la rejilla.
- [ ] `npm run lint`, `typecheck`, `test`, `build` en verde.

## 7. Cómo pedírselo a Claude Code

```text
Lee CLAUDE.md y docs/GUIA-PROYECTOS.md. Revisa primero src/domain/types.ts,
src/data/profile.ts y cómo App decide las secciones por modo: si algo de la guía no
coincide con el código real, dímelo y ajusta la propuesta. Propón el plan para
construir la sección Proyectos (domain/sections.ts, hooks/useSectionNumber.ts,
archivos nuevos en sections/ y sus pruebas) siguiendo el orden de la sección 2.
Incluye en la propuesta cambiar las etiquetas escritas a mano (02, 03) de las otras
secciones por useSectionNumber. No modifiques nada hasta que yo apruebe.
```
