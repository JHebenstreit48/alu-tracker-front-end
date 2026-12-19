export function shuffleAfterFirst<T>(items: readonly T[]): T[] {
  if (items.length === 0) return [];
  const [first, ...rest] = items;
  for (let i = rest.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [first, ...rest];
}