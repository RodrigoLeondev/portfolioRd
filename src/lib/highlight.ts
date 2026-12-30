export interface TextSegment {
  text: string;
  highlighted: boolean;
}

// Con un grupo de captura, split deja los textos marcados en las posiciones impares.
const HIGHLIGHT_PATTERN = /\*\*(.+?)\*\*/;

export function splitHighlights(text: string): readonly TextSegment[] {
  return text
    .split(HIGHLIGHT_PATTERN)
    .map((part, index) => ({ text: part, highlighted: index % 2 === 1 }))
    .filter((segment) => segment.text !== '');
}

export function stripHighlights(text: string): string {
  return splitHighlights(text)
    .map((segment) => segment.text)
    .join('');
}
