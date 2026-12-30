interface TitleSectionsProps {
  title?: string;
  numCounterSection: string;
  id?: string;
}

export default function TitleSections({ title, numCounterSection, id }: TitleSectionsProps) {
  return (
    <div id={id}>
      <p className="text-xs font-light text-cyan-400">{numCounterSection}</p>
      <h2 className="mt-2 text-5xl font-bold">{title}</h2>
    </div>
  );
}
