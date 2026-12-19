import type { CarSortMode } from '@/types/cars/viewMode/sortMode';

export interface SortToggleProps {
  sortMode: CarSortMode;
  onSortModeChange: (mode: CarSortMode) => void;
}