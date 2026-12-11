import { useContext } from 'react';
import { FilteredCarsContext } from '@/context/Cars/filteredCarsContextValue';

export function useFilteredCarsContext() {
  return useContext(FilteredCarsContext);
}