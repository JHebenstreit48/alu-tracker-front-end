import { useMemo } from 'react';
import type { Car } from '@/types/shared/car';
import type { CarTracking } from '@/types/shared/tracking';
import type { StarRankOwnershipDatum } from '@/types/Tracking/starRankStats';
import { getTierStats, mapTrackingByKey } from '@/utils/carTracker';

const MAX_STAR_RANKS = [3, 4, 5, 6] as const;

export function useStarRankOwnershipStats(
  allCars: Car[],
  enrichedTrackedCars: (Car & CarTracking)[]
): StarRankOwnershipDatum[] {
  return useMemo(() => {
    const trackingByKey = mapTrackingByKey(enrichedTrackedCars);

    return MAX_STAR_RANKS.map((rank) => {
      const carsOfRank = allCars.filter((car) => car.stars === rank);
      const { owned, totalInGame } = getTierStats(carsOfRank, trackingByKey);
      return { starRank: rank, owned, unowned: totalInGame - owned };
    });
  }, [allCars, enrichedTrackedCars]);
}