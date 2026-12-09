export const CLASS_ORDER = ['D', 'C', 'B', 'A', 'S'] as const;
export type CarClass = (typeof CLASS_ORDER)[number];

export function groupByClass<T extends { Class: string }>(
  rows: T[]
): { cls: CarClass; rows: T[] }[] {
  return CLASS_ORDER.map((cls) => ({
    cls,
    rows: rows.filter((row) => row.Class === cls),
  })).filter((group) => group.rows.length > 0);
}