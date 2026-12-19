import type { CarSortMode } from '@/types/cars/ViewMode/sortMode';

export interface SortToggleProps {
  sortMode: CarSortMode;
  onSortModeChange: (mode: CarSortMode) => void;
}