import { useSearchParams } from 'react-router-dom';
import type { GameEvent } from '@/types/events';
import { getItemYears } from '@/utils/shared/seasonItems';

export type EventFilterKey = 'type' | 'year' | 'season';

function getOptions(values: (string | undefined)[]): string[] {
  return [...new Set(values.filter((value): value is string => Boolean(value)))];
}

export function useEventFilters(events: GameEvent[]) {
  const [params, setParams] = useSearchParams();

  const pick = (key: EventFilterKey, options: string[]) => {
    const requested = params.get(key) ?? '';
    return options.includes(requested) ? requested : '';
  };

  const types = getOptions(events.map((event) => event.eventType)).sort();
  const years = getOptions(events.flatMap(getItemYears)).sort().reverse();
  const type = pick('type', types);
  const year = pick('year', years);

  const yearEvents = events.filter((event) => !year || getItemYears(event).includes(year));
  const seasons = getOptions(yearEvents.map((event) => event.seasonId));
  const season = pick('season', seasons);

  const filtered = yearEvents
    .filter((event) => !type || event.eventType === type)
    .filter((event) => !season || event.seasonId === season);

  const setFilter = (key: EventFilterKey, value: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (key === 'year') next.delete('season');
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true }
    );
  };

  const isFiltering = Boolean(type || year || season);

  return { type, types, year, years, season, seasons, filtered, isFiltering, setFilter };
}