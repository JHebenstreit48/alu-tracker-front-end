import { useState } from 'react';
import type { Car } from '@/types/shared/car';
import { FilteredCarsContext } from '@/context/Cars/filteredCarsContextValue';

export function FilteredCarsProvider({ children }: { children: React.ReactNode }) {
  const [filteredCars, setFilteredCars] = useState<Car[]>([]);
  return (
    <FilteredCarsContext.Provider value={{ filteredCars, setFilteredCars }}>
      {children}
    </FilteredCarsContext.Provider>
  );
}