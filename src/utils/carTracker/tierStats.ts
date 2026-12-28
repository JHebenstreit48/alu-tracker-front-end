import type { Car } from '@/types/shared/car';
import type { CarTracking } from '@/types/shared/tracking';
import type { TierStats } from '@/types/Tracking/starRankStats';
import { generateCarKey } from '@/utils/shared/StorageUtils';
import { isOwned } from '@/utils/carTracker/isOwned';

export function mapTrackingByKey(trackedCars: (Car & CarTracking)[]): Map<string, CarTracking> {
  return new Map(trackedCars.map((car) => [generateCarKey(car.brand, car.model), car]));
}

// Maxed means the car reached its own max star rank, not gold max
function isMaxStars(car: Car, tracking?: CarTracking): boolean {
  if (!tracking) return false;
  if (typeof tracking.stars === 'number') return tracking.stars >= car.stars;
  return Boolean(tracking.maxed ?? tracking.isMaxed);
}

export function getTierStats(cars: Car[], trackingByKey: Map<string, CarTracking>): TierStats {
  const getTracking = (car: Car) => trackingByKey.get(generateCarKey(car.brand, car.model));

  const ownedCars = cars.filter((car) => isOwned(getTracking(car)));
  const owned = ownedCars.length;
  const maxed = ownedCars.filter((car) => isMaxStars(car, getTracking(car))).length;

  return {
    owned,
    inProgress: owned - maxed,
    maxed,
    totalInGame: cars.length,
    percentMaxed: owned > 0 ? (maxed / owned) * 100 : 0,
  };
}