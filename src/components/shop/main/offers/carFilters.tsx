import FilterSelect from '@/components/events/overview/filterSelect';

interface Props {
  classes: string[];
  carClass: string;
  search: string;
  onClassChange: (carClass: string) => void;
  onSearchChange: (search: string) => void;
}

export default function CarFilters(props: Props) {
  const { classes, carClass, search, onClassChange, onSearchChange } = props;

  return (
    <div className="seasonPicker carFilters">
      <label>
        Search
        <input
          type="search"
          value={search}
          placeholder="Car name"
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>
      <FilterSelect
        label="Class"
        allLabel="All classes"
        value={carClass}
        options={classes}
        getLabel={(option) => `Class ${option}`}
        onChange={onClassChange}
      />
    </div>
  );
}