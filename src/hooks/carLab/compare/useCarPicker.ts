import { useMemo, useState } from 'react';
import type { CarLabListItem } from '@/types/CarLab/carLab';
import type { PickerFilterValues } from '@/types/CarLab/picker';
import {
  EMPTY_PICKER_FILTERS,
  filterItems,
  hasPickerFilters,
  pickerOptions,
} from '@/utils/carLab/data/searchCars';

export function useCarPicker(items: CarLabListItem[], value: string | null, exclude: string | null) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<PickerFilterValues>(EMPTY_PICKER_FILTERS);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const results = useMemo(
    () => filterItems(items, query, filters, exclude),
    [items, query, filters, exclude]
  );
  const options = useMemo(() => pickerOptions(items), [items]);
  const selected = items.find((item) => item.slug === value);

  const setFilter = <K extends keyof PickerFilterValues>(key: K, next: PickerFilterValues[K]) => {
    setFilters((prev) => ({ ...prev, [key]: next }));
    setActive(0);
  };

  return {
    filters,
    options,
    results,
    active,
    open,
    total: items.length,
    filtered: hasPickerFilters(filters),
    // Closed: show the picked car's name; open: show what the user is typing.
    inputText: open ? query : (selected?.name ?? ''),
    setActive,
    setFilter,
    resetFilters: () => setFilters(EMPTY_PICKER_FILTERS),
    search: (text: string) => {
      setQuery(text);
      setActive(0);
      setOpen(true);
    },
    move: (step: number) => {
      setOpen(true);
      setActive((i) => (results.length ? (i + step + results.length) % results.length : 0));
    },
    openList: () => {
      setQuery('');
      setActive(0);
      setOpen(true);
    },
    close: () => {
      setOpen(false);
      setQuery('');
    },
  };
}