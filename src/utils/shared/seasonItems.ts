import type { SeasonItem } from '@/types/shared/seasonItem';

function getToday(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function getItemYear(item: SeasonItem): string {
  return item.start?.slice(0, 4) ?? 'Unknown';
}

export function getItemYears(item: SeasonItem): string[] {
  const first = Number(getItemYear(item));
  const last = Number(item.end?.slice(0, 4) ?? first);
  if (Number.isNaN(first)) return ['Unknown'];

  return Array.from({ length: last - first + 1 }, (_, index) => String(first + index));
}

export function getItemStatus(item: SeasonItem): 'Upcoming' | 'Current' | 'Ended' {
  const today = getToday();
  if (item.start && item.start > today) return 'Upcoming';
  if (item.end && item.end < today) return 'Ended';
  return 'Current';
}

export function getDefaultItem<T extends SeasonItem>(items: T[]): T | undefined {
  return (
    items.find((item) => getItemStatus(item) === 'Current') ??
    items.find((item) => getItemStatus(item) === 'Ended') ??
    items[0]
  );
}