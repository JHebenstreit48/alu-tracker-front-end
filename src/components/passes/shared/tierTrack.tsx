import RewardCard from '@/components/passes/shared/rewardCard';
import type { Tier } from '@/types/passes';

interface Props {
  paid: Tier[];
  free: Tier[];
  paidLabel: string;
  freeLabel: string;
}

function TrackRow({ label, tiers, kind }: { label: string; tiers: Tier[]; kind: string }) {
  return (
    <tr className={`tierTrack__row tierTrack__row--${kind}`}>
      <th scope="row">{label}</th>
      {tiers.map((tier) => (
        <td key={tier.tier}>
          <div className="tierTrack__rewards">
            {tier.rewards.length === 0 && <span className="tierTrack__none">No reward</span>}
            {tier.rewards.map((reward, index) => (
              <RewardCard key={index} reward={reward} />
            ))}
          </div>
        </td>
      ))}
    </tr>
  );
}

export default function TierTrack({ paid, free, paidLabel, freeLabel }: Props) {
  const tiers = paid.length >= free.length ? paid : free;

  return (
    <div className="tierTrack" tabIndex={0} role="region" aria-label="Rewards by tier">
      <table>
        <thead>
          <tr>
            <th scope="col">Tier</th>
            {tiers.map((tier) => (
              <th key={tier.tier} scope="col">
                {tier.tier}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paid.length > 0 && <TrackRow label={paidLabel} tiers={paid} kind="paid" />}
          {free.length > 0 && <TrackRow label={freeLabel} tiers={free} kind="free" />}
        </tbody>
      </table>
    </div>
  );
}