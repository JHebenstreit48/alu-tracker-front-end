import { useCallback, useState } from 'react';
import type { CarSortMode } from '@/types/Cars/ViewMode/sortMode';

const STORAGE_KEY = 'carSortMode';

function readSortMode(): CarSortMode {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'garageOrder' ? 'garageOrder' : 'alphabetical';
  } catch {
    return 'alphabetical';
  }
}

/** A–Z / Garage Order view toggle, kept across refreshes and browser restarts. */
export function useCarSort() {
  const [sortMode, setSortModeState] = useState<CarSortMode>(readSortMode);

  const setSortMode = useCallback((mode: CarSortMode) => {
    setSortModeState(mode);
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Storage unavailable: the toggle still works, just isn't saved
    }
  }, []);

  return { sortMode, setSortMode };
}