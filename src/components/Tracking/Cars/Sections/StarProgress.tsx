import { useState } from 'react';
import type { Car } from '@/types/shared/car';
import type { CarTracking } from '@/types/shared/tracking';
import type { StarRank } from '@/types/Tracking/starRankStats';
import StarRankCircles from '@/components/Tracking/Cars/ProgressCircles/CarStars/Layout/StarRankCircles';
import StarRankCarList from '@/components/Tracking/Cars/ProgressCircles/CarStars/UI/StarRankCarList';
import MaxStarRank from '@/components/Tracking/Cars/MaxStarRank/Layout/MaxStarRank';
import StarRankOwnershipChart from '@/components/Tracking/Cars/Charts/StarRankOwnershipChart';
import MaxClassRank from '@/components/Tracking/Cars/MaxClassRank/Layout/MaxClassRank';
import { useStarRankOwnershipStats } from '@/hooks/Tracking/useStarRankOwnershipStats';

interface Props {
  allCars: Car[];
  totalCars: number;
  ownedCount: number;
  starCounts: Record<StarRank, number>;
  carsByStar: Record<StarRank, Car[]>;
  enrichedTrackedCars: (Car & CarTracking)[];
}

export default function StarProgress({
  allCars,
  totalCars,
  ownedCount,
  starCounts,
  carsByStar,
  enrichedTrackedCars,
}: Props) {
  const barData = useStarRankOwnershipStats(allCars, enrichedTrackedCars);
  const [selectedRank, setSelectedRank] = useState<StarRank | null>(null);

  // Clicking the open circle again closes its list
  const toggleRank = (rank: StarRank) =>
    setSelectedRank((current) => (current === rank ? null : rank));

  return (
    <section className="trackerPanel">
      <h2 className="starProgressTitle">Star Rank Progress</h2>

      <div className="starProgressRow">
        <div className="circleColumn">
          <StarRankCircles
            starCounts={starCounts}
            totalOwned={ownedCount}
            selectedRank={selectedRank}
            onSelect={toggleRank}
          />
        </div>

        {selectedRank !== null && (
          <StarRankCarList
            rank={selectedRank}
            cars={carsByStar[selectedRank]}
            onClose={() => setSelectedRank(null)}
          />
        )}

        <div className="tableColumn">
          <MaxStarRank
            allCars={allCars}
            trackedCars={enrichedTrackedCars}
            totalCars={totalCars}
          />
        </div>
      </div>

      <div className="starProgressRow">
        <div className="chartColumn">
          <StarRankOwnershipChart data={barData} />
        </div>

        <div className="classColumn">
          <MaxClassRank allCars={allCars} trackedCars={enrichedTrackedCars} />
        </div>
      </div>
    </section>
  );
}