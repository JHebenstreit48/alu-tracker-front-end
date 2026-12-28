import { CircularProgressbarWithChildren, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

import type { StarRank } from '@/types/Tracking/starRankStats';
import { getImageUrl } from '@/utils/shared/imageUrl';

interface StarRankMeterProps {
  rank: StarRank;
  count: number;
  totalOwned: number;
  isSelected: boolean;
  onSelect: (rank: StarRank) => void;
}

const STAR_ICON_REL_PATH = '/images/icons/star.png';

export default function StarRankMeter({
  rank,
  count,
  totalOwned,
  isSelected,
  onSelect,
}: StarRankMeterProps) {
  const percent = totalOwned > 0 ? (count / totalOwned) * 100 : 0;
  const starIconUrl = getImageUrl(STAR_ICON_REL_PATH);

  return (
    <button
      type="button"
      className={`starRankCircleWrapper${isSelected ? ' isSelected' : ''}`}
      aria-expanded={isSelected}
      aria-label={`${count} cars at ${rank} stars`}
      disabled={count === 0}
      onClick={() => onSelect(rank)}
    >
      <CircularProgressbarWithChildren
        value={percent}
        strokeWidth={10}
        styles={buildStyles({
          pathColor: 'gold',
          trailColor: '#333',
          textColor: 'white',
        })}
      >
        <div className="starIconsContainer">
          {Array.from({ length: rank }, (_, i) => (
            <img key={i} src={starIconUrl} alt="" className="starIcon" />
          ))}
        </div>
        <div className="starRankCount">
          {count} {count === 1 ? 'car' : 'cars'}
        </div>
        <div className="starRankPercent">{Math.round(percent)}%</div>
      </CircularProgressbarWithChildren>
    </button>
  );
}