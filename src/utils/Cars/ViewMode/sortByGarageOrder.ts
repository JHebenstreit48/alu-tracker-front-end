import type { Car } from '@/types/shared/car';
import type { CarSortMode } from '@/types/Cars/ViewMode/sortMode';

const hasGarageOrder = (car: Car): car is Car & { garageOrder: number } =>
  typeof car.garageOrder === 'number';

/** Only cars that have a garageOrder, sorted 1, 2, 3… like the in-game garage. */
export function sortByGarageOrder(cars: Car[]): Car[] {
  return cars.filter(hasGarageOrder).sort((a, b) => a.garageOrder - b.garageOrder);
}

/** A–Z leaves the list exactly as it already is; Garage Order re-sorts it. */
export function applyCarSort(cars: Car[], mode: CarSortMode): Car[] {
  return mode === 'garageOrder' ? sortByGarageOrder(cars) : cars;
}