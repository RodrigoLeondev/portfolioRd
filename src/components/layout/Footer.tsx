import { Container } from '@/components/ui/Container';

export function Footer() {
  return (
    <footer className="border-border border-t py-8">
      <Container className="text-muted flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Rodrigo León. Todos los derechos reservados.</p>
      </Container>
    </footer>
  );
}
