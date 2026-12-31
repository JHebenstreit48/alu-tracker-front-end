const DASH = ' - ';

function hasOneOuterPair(note: string): boolean {
  let depth = 0;

  for (let i = 0; i < note.length; i += 1) {
    if (note.charAt(i) === '(') depth += 1;
    if (note.charAt(i) === ')') depth -= 1;
    if (depth === 0) return i === note.length - 1;
  }

  return false;
}

function isNumberRange(text: string, dashIndex: number): boolean {
  const before = text.charAt(dashIndex - 1);
  const after = text.charAt(dashIndex + DASH.length);
  return /\d/.test(before) && /\d/.test(after);
}

export function splitMethodNote(note: string | null): string[] {
  if (!note) return [];
  if (!hasOneOuterPair(note)) return [note];

  const text = note.slice(1, -1).trim();
  let dashIndex = text.indexOf(DASH);

  while (dashIndex !== -1 && isNumberRange(text, dashIndex)) {
    dashIndex = text.indexOf(DASH, dashIndex + DASH.length);
  }

  if (dashIndex === -1) return [text];

  const details = text.slice(dashIndex + DASH.length);
  return [text.slice(0, dashIndex), details.charAt(0).toUpperCase() + details.slice(1)];
}