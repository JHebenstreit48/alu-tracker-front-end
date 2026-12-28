import MaxClassTables from '@/components/Tracking/Cars/MaxClassRank/UI/MaxClassTables';
import type { Car } from '@/types/shared/car';
import type { CarTracking } from '@/types/shared/tracking';
import { getTierStats, mapTrackingByKey } from '@/utils/carTracker';

interface Props {
  allCars: Car[];
  trackedCars: (Car & CarTracking)[];
}

const CLASSES = ['D', 'C', 'B', 'A', 'S'] as const;

export default function MaxClassRank({ allCars, trackedCars }: Props) {
  const trackingByKey = mapTrackingByKey(trackedCars);

  return (
    <div className="maxClassSection">
      <h3 className="maxClassGridTitle">Class Tier Progress</h3>

      <div className="maxClassGridWrapper">
        <div className="maxClassGrid">
          {CLASSES.map((carClass) => {
            const carsOfClass = allCars.filter((car) => car.class === carClass);
            return (
              <MaxClassTables
                key={carClass}
                carClass={carClass}
                {...getTierStats(carsOfClass, trackingByKey)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}