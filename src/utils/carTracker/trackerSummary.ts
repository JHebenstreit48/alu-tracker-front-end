import type { Car } from '@/types/shared/car';
import type { CarTrackingMap } from '@/types/shared/tracking';
import type { StarRank, TrackerSummary } from '@/types/Tracking/starRankStats';
import { generateCarKey } from '@/utils/shared/StorageUtils';
import { isOwned } from '@/utils/carTracker/isOwned';

function countStars(starList: number[]): Record<StarRank, number> {
  const counts: Record<StarRank, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  starList.forEach((stars) => {
    if (stars >= 1 && stars <= 6) counts[stars as StarRank] += 1;
  });
  return counts;
}

// Key cars start at 1 star, so an owned key car never counts as 0
function currentStars(car: Car, stars = 0): number {
  return car.keyCar ? Math.max(1, stars) : stars;
}

export function buildTrackerSummary(cars: Car[], allTracked: CarTrackingMap): TrackerSummary {
  // Only cars in the database count, so every section uses the same list
  const entries = cars.flatMap((car) => {
    const carId = generateCarKey(car.brand, car.model);
    const saved = allTracked[carId];
    return saved ? [{ car, carId, tracking: { ...saved, owned: isOwned(saved) } }] : [];
  });

  const keyEntries = entries.filter(({ car }) => car.keyCar);
  const ownedEntries = entries.filter(({ tracking }) => tracking.owned);

  return {
    trackedCars: entries.map(({ carId, tracking }) => ({ ...tracking, carId })),
    keySummary: {
      total: cars.filter((car) => car.keyCar).length,
      obtained: keyEntries.filter(({ tracking }) => tracking.keyObtained).length,
      owned: keyEntries.filter(({ tracking }) => tracking.owned).length,
    },
    starCounts: countStars(ownedEntries.map(({ car, tracking }) => currentStars(car, tracking.stars))),
    enrichedTrackedCars: entries.map(({ car, tracking }) => ({ ...car, ...tracking })),
  };
}