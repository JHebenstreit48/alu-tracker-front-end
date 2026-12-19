import { createContext } from 'react';
import type { FilteredCarsContextValue } from '@/types/cars/filters/filteredCarsContext';

export const FilteredCarsContext = createContext<FilteredCarsContextValue>({
  filteredCars: [],
  setFilteredCars: () => {},
});