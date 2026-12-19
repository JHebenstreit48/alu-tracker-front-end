import CarData from '@/components/cars/pageBody';
import { FilteredCarsProvider } from '@/context/Cars/filteredCarsContext';
import { useCarPageData } from '@/hooks/cars/api/useCarPageData';
import { buildCarPageProps } from '@/utils/Cars/buildCarPageProps';

function CarsInner() {
  const data = useCarPageData();
  return <CarData {...buildCarPageProps(data)} />;
}

export default function Cars() {
  return (
    <FilteredCarsProvider>
      <CarsInner />
    </FilteredCarsProvider>
  );
}