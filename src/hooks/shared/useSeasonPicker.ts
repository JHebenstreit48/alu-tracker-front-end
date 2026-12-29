import { useSearchParams } from 'react-router-dom';
import type { SeasonItem } from '@/types/shared/seasonItem';
import { getDefaultItem, getItemYear } from '@/utils/shared/seasonItems';

export function useSeasonPicker<T extends SeasonItem>(items: T[]) {
  const [params, setParams] = useSearchParams();

  const selected = items.find((item) => item.id === params.get('id')) ?? getDefaultItem(items);
  const year = selected ? getItemYear(selected) : '';
  const years = [...new Set(items.map(getItemYear))].sort().reverse();
  const yearItems = items.filter((item) => getItemYear(item) === year);

  const selectItem = (id: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set('id', id);
        return next;
      },
      { replace: true }
    );
  };

  const selectYear = (nextYear: string) => {
    const match = getDefaultItem(items.filter((item) => getItemYear(item) === nextYear));
    if (match) selectItem(match.id);
  };

  return { selected, year, years, yearItems, selectItem, selectYear };
}