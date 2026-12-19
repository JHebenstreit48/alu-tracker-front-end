import type { ObtainableStatus, ObtainableViaEntry } from '@/types/shared/car';

// Removed cars: removal first, recent past next, obsolete and original always last.
const REMOVED_ORDER: readonly ObtainableStatus[] = [
  'removed',
  'inactive',
  'upcoming',
  'current',
  'obsolete',
  'original',
];

// Unknown statuses (bad data) sit just above obsolete so original stays last.
function removedRank(status: ObtainableStatus): number {
  const index = REMOVED_ORDER.indexOf(status);
  return index === -1 ? REMOVED_ORDER.length - 2.5 : index;
}

// True when the car has a "removed" status group.
export function hasRemovedGroup(groups: ObtainableViaEntry[]): boolean {
  return groups.some((group) => group.status === 'removed');
}

// Reordered copy for removed cars; any other car's groups are returned unchanged.
export function applyRemovedOrder(groups: ObtainableViaEntry[]): ObtainableViaEntry[] {
  if (!hasRemovedGroup(groups)) return groups;
  return [...groups].sort((a, b) => removedRank(a.status) - removedRank(b.status));
}