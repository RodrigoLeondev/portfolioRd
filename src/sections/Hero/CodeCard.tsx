interface CodeCardProps {
  role: string;
  stack: string[];
  location: string;
  status: string;
}

export function CodeCard({ role, stack, location, status }: CodeCardProps) {
  const stackLiteral = `[${stack.map((s) => `"${s}"`).join(', ')}]`;

  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-surface">
      <figcaption className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-accent" />
        </span>
        <span className="font-mono text-xs text-muted">profile.ts</span>
      </figcaption>
      <pre className="overflow-x-auto p-5 font-mono text-xs leading-6">
        <code>
          <span className="text-muted">const</span> rodrigo:{' '}
          <span className="text-accent">Developer</span> = {'{'}
          {'\n'}
          {'  '}role: <span className="text-foreground">"{role}"</span>,{'\n'}
          {'  '}stack: <span className="text-foreground">{stackLiteral}</span>,{'\n'}
          {'  '}location: <span className="text-foreground">"{location}"</span>,{'\n'}
          {'  '}status: <span className="text-foreground">"{status}"</span>,{'\n'}
          {'}'}
        </code>
      </pre>
    </figure>
  );
}
