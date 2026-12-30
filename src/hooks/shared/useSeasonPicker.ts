import { useSearchParams } from 'react-router-dom';
import type { SeasonItem } from '@/types/shared/seasonItem';
import { getDefaultItem, getItemYear, getItemYears } from '@/utils/shared/seasonItems';

export function useSeasonPicker<T extends SeasonItem>(items: T[]) {
  const [params, setParams] = useSearchParams();

  const selected = items.find((item) => item.id === params.get('id')) ?? getDefaultItem(items);
  const requestedYear = params.get('year') ?? '';
  const selectedYears = selected ? getItemYears(selected) : [];
  const startYear = selected ? getItemYear(selected) : '';
  const year = selectedYears.includes(requestedYear) ? requestedYear : startYear;

  const years = [...new Set(items.flatMap(getItemYears))].sort().reverse();
  const yearItems = items.filter((item) => getItemYears(item).includes(year));

  const select = (id: string, nextYear: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set('id', id);
        next.set('year', nextYear);
        return next;
      },
      { replace: true }
    );
  };

  const selectItem = (id: string) => select(id, year);

  const selectYear = (nextYear: string) => {
    const match = getDefaultItem(items.filter((item) => getItemYears(item).includes(nextYear)));
    if (match) select(match.id, nextYear);
  };

  return { selected, year, years, yearItems, selectItem, selectYear };
}