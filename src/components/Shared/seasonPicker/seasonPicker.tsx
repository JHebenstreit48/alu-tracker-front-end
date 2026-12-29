import type { SeasonItem } from '@/types/shared/seasonItem';

interface Props {
  label: string;
  year: string;
  years: string[];
  items: SeasonItem[];
  selectedId: string;
  onYearChange: (year: string) => void;
  onItemChange: (id: string) => void;
}

export default function SeasonPicker(props: Props) {
  const { label, year, years, items, selectedId, onYearChange, onItemChange } = props;

  return (
    <div className="seasonPicker">
      <label>
        Year
        <select value={year} onChange={(event) => onYearChange(event.target.value)}>
          {years.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label>
        {label}
        <select value={selectedId} onChange={(event) => onItemChange(event.target.value)}>
          {items.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}