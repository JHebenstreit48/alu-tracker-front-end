import FilterSelect from '@/components/events/overview/filterSelect';
import type { EventFilterKey } from '@/hooks/events';
import { getEventTypeLabel, getSeasonLabel } from '@/utils/events';

interface Props {
  type: string;
  types: string[];
  year: string;
  years: string[];
  season: string;
  seasons: string[];
  setFilter: (key: EventFilterKey, value: string) => void;
}

export default function EventFilters(props: Props) {
  const { type, types, year, years, season, seasons, setFilter } = props;

  return (
    <div className="seasonPicker eventFilters">
      <FilterSelect
        label="Type"
        allLabel="All types"
        value={type}
        options={types}
        getLabel={getEventTypeLabel}
        onChange={(value) => setFilter('type', value)}
      />
      <FilterSelect
        label="Year"
        allLabel="All years"
        value={year}
        options={years}
        onChange={(value) => setFilter('year', value)}
      />
      <FilterSelect
        label="Season"
        allLabel="All seasons"
        value={season}
        options={seasons}
        getLabel={getSeasonLabel}
        onChange={(value) => setFilter('season', value)}
      />
    </div>
  );
}