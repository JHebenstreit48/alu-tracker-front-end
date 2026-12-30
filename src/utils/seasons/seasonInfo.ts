import type { Season } from '@/types/seasons';
import { getItemStatus, getItemYears } from '@/utils/shared/seasonItems';

export function getSeasonYears(season: Season): string[] {
  if (season.start) return getItemYears(season);
  return [season.year ?? 'Unknown'];
}

export function getSeasonStatus(season: Season): string {
  return season.start ? getItemStatus(season) : 'Ended';
}