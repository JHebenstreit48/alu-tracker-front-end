import { Link } from 'react-router-dom';
import type { EventReward } from '@/types/events';
import { formatEventReward } from '@/utils/events';

export default function RewardLines({ rewards }: { rewards: EventReward[] }) {
  return (
    <ul className="eventRewards">
      {rewards.map((reward, index) => {
        const { title, label, value } = formatEventReward(reward);
        const key = reward.normalizedKey;
        return (
          <li key={index}>
            {key ? <Link to={`/cars/${key}`}>{title}</Link> : title}
            {label && ` ${label}`} {value && <strong>{value}</strong>}
          </li>
        );
      })}
    </ul>
  );
}