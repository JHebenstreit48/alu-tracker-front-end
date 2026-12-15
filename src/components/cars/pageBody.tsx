import CarsResults from '@/components/Cars/layout/CarsResults';
import CarsSidebar from '@/components/Cars/layout/CarsSidebar';
import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';

import '@/scss/cars/index.scss';
import type { CarDataProps } from '@/types/Cars/Filters/carPageProps';

export default function CarData({
  loading,
  trackerMode,
  error,
  filterProps,
  obtainMethodProps,
  viewMode,
  cars,
  selectedClass,
  pagination,
}: CarDataProps) {
  if (error) {
    return (
      <div className="cars">
        <PageTab title="Cars">
          <Header className="carsHeader" />
          <div className="error-message">{error}</div>
        </PageTab>
      </div>
    );
  }

  return (
    <div className="cars">
      <PageTab title="Cars">
        <Header className="carsHeader" />

        <div className="carsLayout">
          <CarsSidebar filterProps={filterProps} obtainMethodProps={obtainMethodProps} />
          <CarsResults
            loading={loading}
            trackerMode={trackerMode}
            viewMode={viewMode}
            cars={cars}
            selectedClass={selectedClass}
            pagination={pagination}
          />
        </div>
      </PageTab>
    </div>
  );
}