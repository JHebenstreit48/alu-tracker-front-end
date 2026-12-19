import { useId, type KeyboardEvent } from 'react';
import type { CarLabListItem } from '@/types/CarLab/carLab';
import type { Slot } from '@/types/CarLab/compare';
import PickerFilters from '@/components/CarLab/compare/cars/pickerFilters';
import PickerList from '@/components/CarLab/compare/cars/pickerList';
import { useCarPicker } from '@/hooks/carLab/compare/useCarPicker';

interface Props {
  slot?: Slot;
  label?: string;
  items: CarLabListItem[];
  value: string | null;
  exclude: string | null;
  onChange: (slug: string | null) => void;
}

export default function CarPicker({ slot = 'a', label, items, value, exclude, onChange }: Props) {
  const id = useId();
  const heading = label ?? (slot === 'a' ? 'Car A' : 'Car B');
  const picker = useCarPicker(items, value, exclude);
  const { results, active, open } = picker;
  const listId = `${id}-list`;

  const pick = (slug: string) => {
    onChange(slug);
    picker.close();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      picker.move(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Enter' && open && results[active]) {
      event.preventDefault();
      pick(results[active].slug);
    } else if (event.key === 'Escape') {
      picker.close();
    }
  };

  return (
    <div className="carLabField carLabPicker">
      <label className="carLabFieldLabel" htmlFor={`${id}-search`}>
        {heading}
      </label>
      <PickerFilters
        filters={picker.filters}
        options={picker.options}
        filtered={picker.filtered}
        onChange={picker.setFilter}
        onReset={picker.resetFilters}
      />
      <div className="carLabPickerBox">
        <input
          id={`${id}-search`}
          className="carLabSelect carLabPickerInput"
          type="text"
          role="combobox"
          autoComplete="off"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && results[active] ? `${listId}-${active}` : undefined}
          placeholder="Search by brand, model or both"
          value={picker.inputText}
          onFocus={picker.openList}
          onBlur={picker.close}
          onChange={(event) => picker.search(event.target.value)}
          onKeyDown={onKeyDown}
        />
        {value && (
          <button
            type="button"
            className="carLabPickerClear"
            aria-label={`Clear ${heading}`}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onChange(null)}
          >
            ×
          </button>
        )}
        {open && (
          <PickerList
            id={listId}
            results={results}
            active={active}
            value={value}
            onPick={pick}
            onHover={picker.setActive}
          />
        )}
      </div>
      <p className="carLabPickerCount">
        {results.length} of {picker.total} cars
      </p>
    </div>
  );
}