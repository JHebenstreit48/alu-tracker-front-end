import type { Car } from '@/types/shared/car';
import type { CarTracking } from '@/types/shared/tracking';

export type StarRank = 1 | 2 | 3 | 4 | 5 | 6;

export interface StarRankOwnershipDatum {
  starRank: number;
  owned: number;
  unowned: number;
}

export interface TierStats {
  owned: number;
  inProgress: number;
  maxed: number;
  totalInGame: number;
  percentMaxed: number;
}

export interface TrackedCar extends CarTracking {
  carId: string;
}

export interface KeyCarSummary {
  total: number;
  obtained: number;
  owned: number;
}

export interface TrackerSummary {
  trackedCars: TrackedCar[];
  keySummary: KeyCarSummary;
  starCounts: Record<StarRank, number>;
  carsByStar: Record<StarRank, Car[]>;
  enrichedTrackedCars: (Car & CarTracking)[];
}

export interface CarTrackerState extends TrackerSummary {
  allCars: Car[];
  totalCars: number;
}