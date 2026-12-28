import type { CarTracking } from '@/types/shared/tracking';

// Older saves may use isOwned, hasCar or hasOwned instead of owned
export function isOwned(tracking?: CarTracking): boolean {
  if (!tracking) return false;
  return Boolean(tracking.owned ?? tracking.isOwned ?? tracking.hasCar ?? tracking.hasOwned);
}