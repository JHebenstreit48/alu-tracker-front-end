import MaxStarTables from '@/components/Tracking/Cars/MaxStarRank/UI/MaxStarTables';
import type { Car } from '@/types/shared/car';
import type { CarTracking } from '@/types/shared/tracking';
import { getTierStats, mapTrackingByKey } from '@/utils/carTracker';

interface Props {
  allCars: Car[];
  trackedCars: (Car & CarTracking)[];
  totalCars: number;
}

const MAX_STAR_RANKS = [3, 4, 5, 6] as const;

export default function MaxStarRank({ allCars, trackedCars, totalCars }: Props) {
  const trackingByKey = mapTrackingByKey(trackedCars);

  return (
    <div className="maxStarSection">
      <h3 className="maxStarGridTitle">Star Tier Progress</h3>

      <div className="maxStarGridWrapper">
        <div className="maxStarGrid">
          {MAX_STAR_RANKS.map((rank) => {
            const carsOfRank = allCars.filter((car) => car.stars === rank);
            return (
              <MaxStarTables key={rank} rank={rank} {...getTierStats(carsOfRank, trackingByKey)} />
            );
          })}

          <p className="totalCarNotice">Total Cars in Game: {totalCars}</p>
        </div>
      </div>
    </div>
  );
}