import type { CarSortMode } from '@/types/Cars/ViewMode/sortMode';

export interface SortToggleProps {
  sortMode: CarSortMode;
  onSortModeChange: (mode: CarSortMode) => void;
}