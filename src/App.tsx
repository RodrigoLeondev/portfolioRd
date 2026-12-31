import { Footer } from '@/components/layout/Footer';
import { AppShell } from '@/components/layout/AppShell';
import Nav from '@/components/layout/Nav';
import { ModeProvider } from '@/context/ModeProvider';
import { Hero } from '@/sections/Hero/Hero';
import { About } from '@/sections/About/About';
import Stack from '@/sections/Stack/Stack';
import Experience from '@/sections/Experience/Experience';
import { Projects } from '@/sections/Projects/Projects';
import { Education } from '@/sections/Education/Education';
import { Contact } from '@/sections/Contact/Contact';

export function App() {
  return (
    <ModeProvider>
      <AppShell header={<Nav />} footer={<Footer />}>
        <Hero />
        <About />
        <Stack />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </AppShell>
    </ModeProvider>
  );
}
