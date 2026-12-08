export function parseXp(value: string): number {
  return Number(value.replace(/,/g, "")) || 0;
}

export function formatXp(value: number): string {
  return value.toLocaleString("en-US");
}

// Returns the formatted value, or null if the input isn't digits only
export function cleanXpInput(raw: string): string | null {
  const value = raw.replace(/,/g, "");
  if (!/^\d*$/.test(value)) return null;
  return value === "" ? "" : Number(value).toLocaleString("en-US");
}