import type { CurrentStarFilterProps } from '@/types/cars/filters/CarFiltersProps';
import type { StarRank } from '@/types/Tracking/starRankStats';

const STAR_RANKS = [1, 2, 3, 4, 5, 6] as const;

export default function CurrentStarFilter({
  currentStarRank,
  onCurrentStarChange,
}: CurrentStarFilterProps) {
  return (
    <label className="DropdownLabel currentStarFilter">
      Current Star Rank:
      <select
        value={currentStarRank ?? ''}
        onChange={(e) =>
          onCurrentStarChange(e.target.value ? (Number(e.target.value) as StarRank) : null)
        }
      >
        <option value="">All Current Stars</option>
        {STAR_RANKS.map((rank) => (
          <option key={rank} value={rank}>
            {'★'.repeat(rank)}
          </option>
        ))}
      </select>
    </label>
  );
}