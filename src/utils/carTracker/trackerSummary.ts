import type { Car } from '@/types/shared/car';
import type { CarTrackingMap } from '@/types/shared/tracking';
import type { StarRank, TrackerSummary } from '@/types/Tracking/starRankStats';
import { generateCarKey } from '@/utils/shared/StorageUtils';
import { isOwned } from '@/utils/carTracker/isOwned';

// Key cars start at 1 star, so an owned key car never counts as 0
function currentStars(car: Car, stars = 0): number {
  return car.keyCar ? Math.max(1, stars) : stars;
}

function groupByStar(owned: { car: Car; stars: number }[]): Record<StarRank, Car[]> {
  const groups: Record<StarRank, Car[]> = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
  owned.forEach(({ car, stars }) => {
    if (stars >= 1 && stars <= 6) groups[stars as StarRank].push(car);
  });
  return groups;
}

export function buildTrackerSummary(cars: Car[], allTracked: CarTrackingMap): TrackerSummary {
  // Only cars in the database count, so every section uses the same list
  const entries = cars.flatMap((car) => {
    const carId = generateCarKey(car.brand, car.model);
    const saved = allTracked[carId];
    return saved ? [{ car, carId, tracking: { ...saved, owned: isOwned(saved) } }] : [];
  });

  const keyEntries = entries.filter(({ car }) => car.keyCar);
  const carsByStar = groupByStar(
    entries
      .filter(({ tracking }) => tracking.owned)
      .map(({ car, tracking }) => ({ car, stars: currentStars(car, tracking.stars) }))
  );

  return {
    trackedCars: entries.map(({ carId, tracking }) => ({ ...tracking, carId })),
    keySummary: {
      total: cars.filter((car) => car.keyCar).length,
      obtained: keyEntries.filter(({ tracking }) => tracking.keyObtained).length,
      owned: keyEntries.filter(({ tracking }) => tracking.owned).length,
    },
    carsByStar,
    starCounts: {
      1: carsByStar[1].length,
      2: carsByStar[2].length,
      3: carsByStar[3].length,
      4: carsByStar[4].length,
      5: carsByStar[5].length,
      6: carsByStar[6].length,
    },
    enrichedTrackedCars: entries.map(({ car, tracking }) => ({ ...car, ...tracking })),
  };
}