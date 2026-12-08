export function splitMethodName(name: string): { main: string; note: string | null } {
  const trimmed = name.trim();
  const openIndex = trimmed.indexOf(' (');

  if (openIndex <= 0 || !trimmed.endsWith(')')) {
    return { main: trimmed, note: null };
  }

  return {
    main: trimmed.slice(0, openIndex),
    note: trimmed.slice(openIndex + 1),
  };
}