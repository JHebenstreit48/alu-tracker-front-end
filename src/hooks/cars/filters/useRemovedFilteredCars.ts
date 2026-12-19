import { useMemo } from 'react';
import type { Car } from '@/types/shared/car';
import { getRemovedInfo } from '@/utils/Cars/getRemovedInfo';

/** When the Removed checkbox is ticked, keeps only cars removed from the game. */
export function useRemovedFilteredCars(cars: Car[], showRemoved: boolean): Car[] {
  return useMemo(
    () => (showRemoved ? cars.filter((car) => getRemovedInfo(car) !== null) : cars),
    [cars, showRemoved]
  );
}