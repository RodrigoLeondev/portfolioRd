import { Container } from '@/components/ui/Container';
import { useProfile } from '@/hooks/useProfile';

export function Footer() {
  const { footer } = useProfile();

  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} · {footer}
        </p>
      </Container>
    </footer>
  );
}
