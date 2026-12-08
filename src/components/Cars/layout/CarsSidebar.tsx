import { useNavigate } from 'react-router-dom';

import CarFilters from '@/components/Cars/Filters/attributes/CarFilters';
import ObtainMethodFilters from '@/components/Cars/Filters/obtainMethod/ObtainMethodsFilters';
import type { CarDataProps } from '@/types/Cars/Filters/carPageProps';

type CarsSidebarProps = Pick<CarDataProps, 'filterProps' | 'obtainMethodProps'>;

/** Left column pieces; each is placed by .carsLayout's grid. */
export default function CarsSidebar({ filterProps, obtainMethodProps }: CarsSidebarProps) {
  const navigate = useNavigate();

  return (
    <>
      <div className="trackerSummaryLink">
        <button className="trackerSummary" onClick={() => navigate('/car-tracker')}>
          Account Progress
        </button>
      </div>

      <CarFilters {...filterProps} availableStars={[3, 4, 5, 6]} />
      <ObtainMethodFilters {...obtainMethodProps} />
    </>
  );
}