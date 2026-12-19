import type { CarLabListItem } from '@/types/CarLab/carLab';
import type { PickerFilterValues, PickerOptions } from '@/types/CarLab/picker';

export const EMPTY_PICKER_FILTERS: PickerFilterValues = { carClass: null, rarity: null, stars: null };

const CLASS_ORDER = ['D', 'C', 'B', 'A', 'S'];
const RARITY_ORDER = ['Uncommon', 'Rare', 'Epic'];

// Lowercase, accents removed, punctuation turned into spaces.
function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

// Every typed word must appear somewhere in brand + model, in any order.
export function matchesQuery(name: string, query: string): boolean {
  const words = normalize(query).split(' ').filter(Boolean);
  if (words.length === 0) return true;
  const haystack = normalize(name);
  return words.every((word) => haystack.includes(word));
}

export function hasPickerFilters(filters: PickerFilterValues): boolean {
  return filters.carClass !== null || filters.rarity !== null || filters.stars !== null;
}

export function filterItems(
  items: CarLabListItem[],
  query: string,
  filters: PickerFilterValues,
  exclude: string | null
): CarLabListItem[] {
  return items.filter(
    (item) =>
      item.slug !== exclude &&
      (filters.carClass === null || item.carClass === filters.carClass) &&
      (filters.rarity === null || item.rarity === filters.rarity) &&
      (filters.stars === null || item.maxStars === filters.stars) &&
      matchesQuery(item.name, query)
  );
}

// Values the cars actually have, in game order; anything unexpected goes last.
function presentInOrder(order: string[], values: string[]): string[] {
  const found = new Set(values.filter(Boolean));
  const known = order.filter((value) => found.has(value));
  const extra = [...found].filter((value) => !order.includes(value)).sort();
  return [...known, ...extra];
}

export function pickerOptions(items: CarLabListItem[]): PickerOptions {
  return {
    classes: presentInOrder(CLASS_ORDER, items.map((item) => item.carClass)),
    rarities: presentInOrder(RARITY_ORDER, items.map((item) => item.rarity)),
    stars: [...new Set(items.map((item) => item.maxStars))].filter(Boolean).sort((a, b) => a - b),
  };
}