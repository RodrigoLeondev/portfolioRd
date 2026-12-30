import { Fragment } from 'react';
import { splitHighlights } from '@/lib/highlight';

interface HighlightedTextProps {
  text: string;
}

export function HighlightedText({ text }: HighlightedTextProps) {
  return (
    <>
      {splitHighlights(text).map((segment, index) =>
        // El índice es estable: los segmentos salen de un texto fijo y no se reordenan.
        segment.highlighted ? (
          <strong key={index} className="font-semibold text-accent">
            {segment.text}
          </strong>
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        ),
      )}
    </>
  );
}
