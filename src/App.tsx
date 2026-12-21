import { Footer } from '@/components/layout/Footer';
import { AppShell } from '@/components/layout/AppShell';
import { Section } from '@/components/ui/Section';

const PLACEHOLDERS = [
  { id: 'inicio', label: 'Prueba', title: 'Inicio' },
  { id: 'experiencia', label: 'Prueba', title: 'Experiencia' },
  { id: 'proyectos', label: 'Prueba', title: 'Proyectos' },
  { id: 'contacto', label: 'Prueba', title: 'Contacto' },
];

export function App() {
  return (
    <AppShell footer={<Footer />}>
      {PLACEHOLDERS.map(({ id, label, title }) => (
        <Section key={id} id={id} label={label} title={title}>
          <div className="border-border bg-surface h-72 rounded-xl border p-6">
            <p className="text-muted max-w-prose">
              Test del test
            </p>
          </div>
        </Section>
      ))}
    </AppShell>
  );
}