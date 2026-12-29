import { Link } from 'react-router-dom';
import type { Reward } from '@/types/passes';
import { formatReward } from '@/utils/passes';

export default function RewardCard({ reward }: { reward: Reward }) {
  const { label, title, value } = formatReward(reward);

  return (
    <div className={`passReward passReward--${reward.type}`}>
      <span className="passReward__label">{label}</span>
      {reward.normalizedKey ? (
        <Link to={`/cars/${reward.normalizedKey}`} className="passReward__title">
          {title}
        </Link>
      ) : (
        <span className="passReward__title">{title}</span>
      )}
      {value && <span className="passReward__value">{value}</span>}
    </div>
  );
}