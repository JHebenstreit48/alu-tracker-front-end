import type { StarRank } from '@/types/Tracking/starRankStats';
import StarRankMeter from '@/components/Tracking/Cars/ProgressCircles/CarStars/UI/StarRankMeter';

interface StarRankCirclesProps {
  starCounts: Record<StarRank, number>;
  totalOwned: number;
  selectedRank: StarRank | null;
  onSelect: (rank: StarRank) => void;
}

const STAR_RANKS = [1, 2, 3, 4, 5, 6] as const;

export default function StarRankCircles({
  starCounts,
  totalOwned,
  selectedRank,
  onSelect,
}: StarRankCirclesProps) {
  return (
    <div className="currentStarRankGridWrapper">
      <h3 className="starRankModuleTitle">Current Star Levels</h3>
      <div className="starRankGrid">
        {STAR_RANKS.map((rank) => (
          <StarRankMeter
            key={rank}
            rank={rank}
            count={starCounts[rank]}
            totalOwned={totalOwned}
            isSelected={selectedRank === rank}
            onSelect={onSelect}
          />
        ))}
      </div>
      <p className="starRankCaption">
        Your {totalOwned} owned cars by current star rank. Select a circle to see its cars.
      </p>
    </div>
  );
}