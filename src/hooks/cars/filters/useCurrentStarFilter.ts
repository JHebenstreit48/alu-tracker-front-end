import { useState } from 'react';
import type { Car } from '@/types/shared/car';
import type { CarTrackingMap } from '@/types/shared/tracking';
import type { StarRank } from '@/types/Tracking/starRankStats';
import { generateCarKey } from '@/utils/shared/StorageUtils';

const STORAGE_KEY = 'selectedCurrentStars';

// Kept across refreshes, like the other Cars page filters
function readSaved(): StarRank | null {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    return saved >= 1 && saved <= 6 ? (saved as StarRank) : null;
  } catch {
    return null;
  }
}

function save(rank: StarRank | null): void {
  try {
    if (rank === null) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, String(rank));
  } catch {
    // Storage unavailable: the filter still works, just isn't saved
  }
}

export function useCurrentStarFilter(cars: Car[], tracking: CarTrackingMap, showOwned: boolean) {
  const [selected, setSelected] = useState<StarRank | null>(readSaved);

  const setCurrentStarRank = (rank: StarRank | null) => {
    setSelected(rank);
    save(rank);
  };

  // Only applies while Owned is checked
  const currentStarRank = showOwned ? selected : null;

  const currentStarCars =
    currentStarRank === null
      ? cars
      : cars.filter((car) => {
          const stars = tracking[generateCarKey(car.brand, car.model)]?.stars ?? 0;
          // Key cars always start at 1 star
          return (car.keyCar ? Math.max(1, stars) : stars) === currentStarRank;
        });

  return { currentStarCars, currentStarRank, setCurrentStarRank };
}