import type { GarageLevelsInterface } from "@/types/GarageLevels";

export function sortLevelKeys(levels: GarageLevelsInterface[]): number[] {
  const keys = (levels ?? [])
    .map((l) => l?.GarageLevelKey)
    .filter((n): n is number => Number.isFinite(n));

  return Array.from(new Set(keys)).sort((a, b) => a - b);
}