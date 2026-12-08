import { useRef } from 'react';

import ClassTables from '@/components/Cars/ClassTables/ClassTables';
import DataNotice from '@/components/Cars/DataNotice/DataNotice';
import CarCount from '@/components/Cars/Filters/pagination/carCount';
import Pagination from '@/components/Cars/Filters/pagination/pagination';
import type { CarDataProps } from '@/types/Cars/Filters/carPageProps';

type CarsResultsProps = Pick<
  CarDataProps,
  'loading' | 'trackerMode' | 'cars' | 'selectedClass' | 'pagination'
>;

export default function CarsResults({
  loading,
  trackerMode,
  cars,
  selectedClass,
  pagination,
}: CarsResultsProps) {
  const resultsTopRef = useRef<HTMLDivElement>(null);
  const showPagination = loading || cars.length > 0;

  const changePage = (page: number) => {
    pagination.onPageChange(page);
    resultsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="carsResults" aria-label="Car list">
      <div ref={resultsTopRef} className="carsResults__top">
        <CarCount
          rangeStart={pagination.rangeStart}
          rangeEnd={pagination.rangeEnd}
          totalFiltered={pagination.totalFiltered}
        />
        <DataNotice />
        {showPagination && (
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={changePage}
            position="top"
          />
        )}
      </div>

      <ClassTables
        cars={cars}
        selectedClass={selectedClass}
        loading={loading}
        trackerMode={trackerMode}
      />

      {showPagination && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          onPageChange={changePage}
          position="bottom"
        />
      )}
    </section>
  );
}