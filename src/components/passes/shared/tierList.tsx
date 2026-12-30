import { Link } from 'react-router-dom';
import type { Reward, Tier } from '@/types/passes';
import { formatReward } from '@/utils/passes';

const LABELED_TYPES = ['blueprint', 'epicImportPart', 'wildCard', 'emoticon', 'decal'];

interface Props {
  paid: Tier[];
  free: Tier[];
  paidLabel: string;
  freeLabel: string;
}

function RewardLines({ rewards }: { rewards: Reward[] }) {
  if (rewards.length === 0) return <span className="tierTrack__none">No reward</span>;

  return (
    <ul>
      {rewards.map((reward, index) => {
        const { label, title, value } = formatReward(reward);
        const key = reward.normalizedKey;
        return (
          <li key={index}>
            {key ? <Link to={`/cars/${key}`}>{title}</Link> : title}
            {LABELED_TYPES.includes(reward.type) && ` ${label}`} <strong>{value}</strong>
          </li>
        );
      })}
    </ul>
  );
}

export default function TierList({ paid, free, paidLabel, freeLabel }: Props) {
  const longest = paid.length >= free.length ? paid : free;
  const half = Math.ceil(longest.length / 2);
  const groups = [longest.slice(0, half), longest.slice(half)].filter((group) => group.length);
  const findRewards = (tiers: Tier[], number: number) =>
    tiers.find((tier) => tier.tier === number)?.rewards ?? [];

  return (
    <div className="tierList">
      {groups.map((group) => (
        <table key={group[0].tier}>
          <thead>
            <tr>
              <th scope="col">Tier</th>
              <th scope="col">{paidLabel}</th>
              <th scope="col">{freeLabel}</th>
            </tr>
          </thead>
          <tbody>
            {group.map(({ tier }) => (
              <tr key={tier}>
                <th scope="row">{tier}</th>
                <td>
                  <RewardLines rewards={findRewards(paid, tier)} />
                </td>
                <td>
                  <RewardLines rewards={findRewards(free, tier)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
}