import { createContext } from 'react';
import type { FilteredCarsContextValue } from '@/types/cars/Filters/filteredCarsContext';

export const FilteredCarsContext = createContext<FilteredCarsContextValue>({
  filteredCars: [],
  setFilteredCars: () => {},
});