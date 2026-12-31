import { Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { LinkButton } from '@/components/ui/LinkButton';
import { useProfile } from '@/hooks/useProfile';

export function Contact() {
  const { contact, email, links } = useProfile();

  return (
    <section id="contacto" aria-labelledby="contact-title" className="scroll-mt-20 py-16 sm:py-24">
      <Container>
        <div className="relative rounded-xl border border-border bg-surface p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
          >
            <div className="absolute -top-24 -right-24 size-96 rounded-full bg-accent/10 blur-3xl" />
          </div>
          <div className="relative flex max-w-2xl flex-col gap-6">
            <div>
              <h2
                id="contact-title"
                className="font-display text-4xl font-semibold tracking-tight sm:text-5xl"
              >
                {contact.headline}
              </h2>
              <span aria-hidden="true" className="mt-4 block h-px w-10 bg-accent" />
            </div>
            <p className="max-w-prose text-lg text-muted">{contact.body}</p>
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-11 items-center gap-3 self-start font-mono text-base break-all text-accent focus-visible:outline-2 focus-visible:outline-accent sm:text-lg"
            >
              <Mail aria-hidden="true" className="size-4 shrink-0" />
              {email}
            </a>
            <div className="flex flex-wrap items-center gap-3">
              <LinkButton href={links.linkedin}>LinkedIn</LinkButton>
              <LinkButton href={links.github}>GitHub</LinkButton>
              <CopyEmailButton email={email} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
