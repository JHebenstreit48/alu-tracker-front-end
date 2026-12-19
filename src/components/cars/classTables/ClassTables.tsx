import { Link } from 'react-router-dom';
import { generateCarKey } from '@/utils/shared/StorageUtils';
import { getRemovedInfo } from '@/utils/Cars/getRemovedInfo';
import OwnedGoldHighlighter from '@/components/cars/classTables/OwnedGoldHighlighter';
import RemovedTag from '@/components/cars/classTables/RemovedTag';
import KeyCarIcon from '@/components/cars/classTables/KeyCarIcon';
import { FavoriteHeart } from '@/components/Shared/CarsAndBrands';
import { CarImageCell } from '@/components/cars/classTables/CarImageCell';
import { useCarListTracking } from '@/hooks/cars/tracking/useCarListTracking';
import type { ClassTablesProps } from '@/types/cars/tables/classTables';

export default function ClassTables({
  cars,
  selectedClass,
  loading,
  trackerMode = false,
}: ClassTablesProps) {
  const headerText = selectedClass === 'All Classes' ? 'All Classes' : selectedClass;
  const { getTrackingForKey } = useCarListTracking();
  const statusMessage = loading
    ? 'Loading cars...'
    : cars.length === 0
      ? 'No cars match these filters.'
      : null;

  return (
    <section className="carGrid" aria-label={headerText}>
      <h2 className="carGrid__heading">{headerText}</h2>

      {statusMessage ? (
        <p className="carGrid__status">{statusMessage}</p>
      ) : (
        <ul className="carGrid__list">
          {cars.map((car) => {
            const carKey = generateCarKey(car.brand, car.model);
            const slug = car.normalizedKey ?? carKey;
            const tracking = getTrackingForKey(carKey);
            const removed = getRemovedInfo(car);

            return (
              <li className={`carCard${removed ? ' removedRow' : ''}`} key={carKey}>
                <div className="carImage carCard__image imageWrapper">
                  <CarImageCell
                    car={car}
                    carKey={carKey}
                    trackingEnabled={trackerMode}
                    tracking={tracking}
                  />
                </div>

                <OwnedGoldHighlighter carKey={carKey} className="carCard__name">
                  <div className="carCell">
                    {car.keyCar === true && <KeyCarIcon />}
                    <Link to={`/cars/${slug}`} state={{ trackerMode }}>
                      {car.brand} {car.model}
                    </Link>
                    <FavoriteHeart carKey={carKey} />
                    {removed && <RemovedTag info={removed} />}
                  </div>
                </OwnedGoldHighlighter>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}