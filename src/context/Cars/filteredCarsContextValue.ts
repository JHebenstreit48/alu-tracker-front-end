import { createContext } from 'react';
import type { FilteredCarsContextValue } from '@/types/Cars/Filters/filteredCarsContext';

export const FilteredCarsContext = createContext<FilteredCarsContextValue>({
  filteredCars: [],
  setFilteredCars: () => {},
});