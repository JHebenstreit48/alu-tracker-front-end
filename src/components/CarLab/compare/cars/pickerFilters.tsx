import type { PickerFilterValues, PickerOptions } from '@/types/CarLab/picker';
import FilterSelect from '@/components/CarLab/compare/cars/filterSelect';

interface Props {
  filters: PickerFilterValues;
  options: PickerOptions;
  filtered: boolean;
  onChange: <K extends keyof PickerFilterValues>(key: K, value: PickerFilterValues[K]) => void;
  onReset: () => void;
}

export default function PickerFilters({ filters, options, filtered, onChange, onReset }: Props) {
  return (
    <div className="carLabPickerFilters">
      <FilterSelect
        label="Class"
        allLabel="All"
        value={filters.carClass ?? ''}
        options={options.classes.map((cls) => ({ value: cls, label: cls }))}
        onChange={(value) => onChange('carClass', value || null)}
      />
      <FilterSelect
        label="Rarity"
        allLabel="All"
        value={filters.rarity ?? ''}
        options={options.rarities.map((rarity) => ({ value: rarity, label: rarity }))}
        onChange={(value) => onChange('rarity', value || null)}
      />
      <FilterSelect
        label="Stars"
        allLabel="All"
        value={filters.stars === null ? '' : String(filters.stars)}
        options={options.stars.map((star) => ({ value: String(star), label: '★'.repeat(star) }))}
        onChange={(value) => onChange('stars', value ? Number(value) : null)}
      />
      {filtered && (
        <button type="button" className="carLabPickerReset" onClick={onReset}>
          Clear filters
        </button>
      )}
    </div>
  );
}