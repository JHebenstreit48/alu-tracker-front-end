import type { Season } from '@/types/seasons';
import { getSeasonYears } from '@/utils/seasons/seasonInfo';

export type SeasonGroup = { year: string; seasons: Season[] };

export function groupByYear(seasons: Season[], selectedYear: string): SeasonGroup[] {
  if (selectedYear) return seasons.length ? [{ year: selectedYear, seasons }] : [];

  const years = [...new Set(seasons.map((season) => getSeasonYears(season)[0]))];

  return years
    .sort()
    .reverse()
    .map((year) => ({
      year,
      seasons: seasons.filter((season) => getSeasonYears(season)[0] === year),
    }));
}