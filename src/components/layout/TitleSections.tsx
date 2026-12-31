interface TitleSectionsProps {
  title?: string;
  numCounterSection: string;
  id?: string;
  description?: string;
}

export default function TitleSections({
  title,
  numCounterSection,
  id,
  description,
}: TitleSectionsProps) {
  return (
    <div>
      <div id={id}>
        <p className="text-xs font-light text-accent">{numCounterSection}</p>
        <h2 className="mt-2 text-5xl font-bold">{title}</h2>
      </div>
      <span aria-hidden="true" className="mt-4 block h-px w-10 bg-accent" />
      {description && <p className="mt-6 max-w-prose text-sm text-muted">{description}</p>}
    </div>
  );
}
