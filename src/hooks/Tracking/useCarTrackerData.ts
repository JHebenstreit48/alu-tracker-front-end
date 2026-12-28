import { useEffect, useMemo, useState } from 'react';
import type { Car } from '@/types/shared/car';
import type { CarTrackingMap } from '@/types/shared/tracking';
import type { CarTrackerState } from '@/types/Tracking/starRankStats';
import { carsAdapter } from '@/lib/Firebase/carsAdapter';
import { getAllCarTrackingData } from '@/utils/shared/StorageUtils';
import { buildTrackerSummary } from '@/utils/carTracker';

// Kept so files that import these types from this hook still work
export type { CarTrackerState, KeyCarSummary, TrackedCar } from '@/types/Tracking/starRankStats';

export function useCarTrackerData(): CarTrackerState {
  const [allCars, setAllCars] = useState<Car[]>([]);
  const [tracking, setTracking] = useState<CarTrackingMap>(() => getAllCarTrackingData());

  // Empty dependency list: the car list downloads once per page visit
  useEffect(() => {
    let active = true;

    carsAdapter
      .list()
      .then((cars) => {
        if (active) setAllCars(cars);
      })
      .catch((err) => {
        console.error('Failed to fetch car list for tracker:', err);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onSynced = () => setTracking(getAllCarTrackingData());
    window.addEventListener('user-progress-synced', onSynced);
    return () => window.removeEventListener('user-progress-synced', onSynced);
  }, []);

  return useMemo(
    () => ({
      allCars,
      totalCars: allCars.length,
      ...buildTrackerSummary(allCars, tracking),
    }),
    [allCars, tracking]
  );
}