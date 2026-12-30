import { useState } from 'react';
import type { GameEvent } from '@/types/events';
import type { Season } from '@/types/seasons';
import { getSeasonStatus, getSeasonYears, groupByYear } from '@/utils/seasons';

export function useSeasonFilters(seasons: Season[], events: GameEvent[]) {
  const [search, setSearch] = useState('');
  const [year, setYear] = useState('');
  const term = search.trim().toLowerCase();

  const matchesSearch = (season: Season) => {
    const eventNames = events
      .filter((event) => event.seasonId === season.id)
      .map((event) => event.name);

    return [season.name, season.update ?? '', ...eventNames].some((text) =>
      text.toLowerCase().includes(term)
    );
  };

  const years = [...new Set(seasons.flatMap(getSeasonYears))].sort().reverse();
  const visible = seasons
    .filter((season) => !year || getSeasonYears(season).includes(year))
    .filter((season) => !term || matchesSearch(season));

  const withStatus = (status: string) =>
    visible.filter((season) => getSeasonStatus(season) === status);

  return {
    search,
    setSearch,
    year,
    setYear,
    years,
    current: withStatus('Current'),
    upcoming: withStatus('Upcoming'),
    pastGroups: groupByYear(withStatus('Ended'), year),
    isFiltering: Boolean(term || year),
    hasResults: visible.length > 0,
  };
}