import { useRef } from 'react';

import ClassTables from '@/components/Cars/ClassTables/ClassTables';
import DataNotice from '@/components/Cars/DataNotice/DataNotice';
import CarCount from '@/components/Cars/Filters/pagination/carCount';
import Pagination from '@/components/Cars/Filters/pagination/pagination';
import SortToggle from '@/components/Cars/ViewMode/SortToggle';
import type { CarDataProps } from '@/types/Cars/Filters/carPageProps';

type CarsResultsProps = Pick<
  CarDataProps,
  'loading' | 'trackerMode' | 'viewMode' | 'cars' | 'selectedClass' | 'pagination'
>;

/** Right column pieces; each is placed by .carsLayout's grid. */
export default function CarsResults({
  loading,
  trackerMode,
  viewMode,
  cars,
  selectedClass,
  pagination,
}: CarsResultsProps) {
  const toolbarRef = useRef<HTMLDivElement>(null);
  const showPagination = loading || cars.length > 0;

  const changePage = (page: number) => {
    pagination.onPageChange(page);
    toolbarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div ref={toolbarRef} className="carsToolbar">
        <SortToggle sortMode={viewMode.sortMode} onSortModeChange={viewMode.onSortModeChange} />

        <div className="carsToolbar__end">
          <div className="carsToolbar__info">
            <CarCount
              rangeStart={pagination.rangeStart}
              rangeEnd={pagination.rangeEnd}
              totalFiltered={pagination.totalFiltered}
            />
            <DataNotice />
          </div>

          {showPagination && (
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={changePage}
              position="top"
            />
          )}
        </div>
      </div>

      <ClassTables
        cars={cars}
        selectedClass={selectedClass}
        loading={loading}
        trackerMode={trackerMode}
      />

      {showPagination && (
        <div className="carsPaginationBottom">
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={changePage}
            position="bottom"
          />
        </div>
      )}
    </>
  );
}