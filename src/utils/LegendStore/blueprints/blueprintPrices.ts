import type { LegendStoreBlueprint } from '@/types/LegendStore';

export function getBlueprintPrices(car: LegendStoreBlueprint): (number | null)[] {
  return Array.from({ length: 5 }, (_, i) => {
    const v = car.BlueprintPrices?.[i];
    return Number.isFinite(v) ? (v as number) : null;
  });
}

export function sumPrices(prices: (number | null)[]): number {
  return prices.reduce<number>((sum, n) => sum + (n ?? 0), 0);
}