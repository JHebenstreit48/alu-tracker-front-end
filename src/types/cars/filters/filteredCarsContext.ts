import type { Car } from '@/types/shared/car';

export interface FilteredCarsContextValue {
  filteredCars: Car[];
  setFilteredCars: (cars: Car[]) => void;
}