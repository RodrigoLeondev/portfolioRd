import { Footer } from '@/components/layout/Footer';
import { AppShell } from '@/components/layout/AppShell';
import { Section } from '@/components/ui/Section';
import Nav from '@/components/layout/Nav';

const PLACEHOLDERS = [
  { id: 'inicio', label: 'Prueba', title: 'Inicio' },
  { id: 'experiencia', label: 'Prueba', title: 'Experiencia' },
  { id: 'proyectos', label: 'Prueba', title: 'Proyectos' },
  { id: 'contacto', label: 'Prueba', title: 'Contacto' },
];

export function App() {
  return (
    <AppShell header={<Nav />} footer={<Footer />}>
      {PLACEHOLDERS.map(({ id, label, title }) => (
        <Section key={id} id={id} label={label} title={title}>
          <div className="h-72 rounded-xl border border-border bg-surface p-6">
            <p className="max-w-prose text-muted">Test del test</p>
          </div>
        </Section>
      ))}
    </AppShell>
  );
}
