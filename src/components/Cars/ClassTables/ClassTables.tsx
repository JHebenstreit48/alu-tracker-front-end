import { Link } from 'react-router-dom';
import { generateCarKey } from '@/utils/shared/StorageUtils';
import { getRemovedInfo } from '@/utils/Cars/getRemovedInfo';
import OwnedGoldHighlighter from '@/components/Cars/ClassTables/OwnedGoldHighlighter';
import RemovedTag from '@/components/Cars/ClassTables/RemovedTag';
import KeyCarIcon from '@/components/Cars/ClassTables/KeyCarIcon';
import { FavoriteHeart } from '@/components/Shared/CarsAndBrands';
import { CarImageCell } from '@/components/Cars/ClassTables/CarImageCell';
import { useCarListTracking } from '@/hooks/Cars/useCarListTracking';
import type { ClassTablesProps } from '@/types/Cars/Tables/classTables';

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
    <div>
      <table>
        <tbody>
          <tr className="tableHeaderRow">
            <th className="tableHeader" colSpan={2}>
              {headerText}
            </th>
          </tr>

          <tr className="headings">
            <th className="tableHeaders">Manufacturer &amp; Model</th>
            <th className="tableHeaders">Image/StarRank</th>
          </tr>

          {statusMessage ? (
            <tr>
              <td colSpan={2}>
                <p>{statusMessage}</p>
              </td>
            </tr>
          ) : (
            cars.map((car) => {
              const carKey = generateCarKey(car.brand, car.model);
              const slug = car.normalizedKey ?? carKey;
              const tracking = getTrackingForKey(carKey);
              const removed = getRemovedInfo(car);

              return (
                <tr className={`tableData${removed ? ' removedRow' : ''}`} key={carKey}>
                  <OwnedGoldHighlighter carKey={carKey}>
                    <div className="carCell">
                      {car.keyCar === true && <KeyCarIcon />}
                      <Link to={`/cars/${slug}`} state={{ trackerMode }}>
                        {car.brand} {car.model}
                      </Link>
                      <FavoriteHeart carKey={carKey} />
                      {removed && <RemovedTag info={removed} />}
                    </div>
                  </OwnedGoldHighlighter>

                  <td className="carImage">
                    <div className="imageWrapper">
                      <CarImageCell
                        car={car}
                        carKey={carKey}
                        trackingEnabled={trackerMode}
                        tracking={tracking}
                      />
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}