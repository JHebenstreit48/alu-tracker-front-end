import FilterSelect from '@/components/events/overview/filterSelect';

interface Props {
  search: string;
  year: string;
  years: string[];
  onSearch: (search: string) => void;
  onYear: (year: string) => void;
}

export default function SeasonFilters({ search, year, years, onSearch, onYear }: Props) {
  return (
    <div className="seasonPicker seasonFilters">
      <label className="seasonSearch">
        Search
        <input
          type="search"
          value={search}
          placeholder="Season, update or event"
          onChange={(event) => onSearch(event.target.value)}
        />
      </label>
      <FilterSelect
        label="Year"
        allLabel="All years"
        value={year}
        options={years}
        onChange={onYear}
      />
    </div>
  );
}