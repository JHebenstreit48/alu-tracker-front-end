import type { Car } from '@/types/shared/car';
import { isGroupedObtainableVia } from '@/utils/CarDetails/obtainableVia';

export type RemovedInfo = {
  removedDate?: string;
  reason?: string;
};

/** Returns the removal details if the car has a "removed" obtainableVia group, otherwise null. */
export function getRemovedInfo(car: Car): RemovedInfo | null {
  if (!isGroupedObtainableVia(car.obtainableVia)) return null;
  const entry = car.obtainableVia.find((group) => group.status === 'removed');
  return entry ? { removedDate: entry.removedDate, reason: entry.reason } : null;
}

/** "2023-07-24" -> "24 Jul 2023". Reads the date as UTC so it never shifts a day. */
export function formatRemovedDate(isoDate?: string): string | null {
  if (!isoDate) return null;
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return null;

  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}