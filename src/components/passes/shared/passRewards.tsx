import TierList from '@/components/passes/shared/tierList';
import TierTrack from '@/components/passes/shared/tierTrack';
import ViewToggle from '@/components/passes/shared/viewToggle';
import { usePassView } from '@/hooks/passes/usePassView';
import type { Pass } from '@/types/passes';

interface Props {
  pass: Pass;
  paidLabel: string;
  freeLabel: string;
}

export default function PassRewards({ pass, paidLabel, freeLabel }: Props) {
  const { view, setView, isListOnly } = usePassView();
  const RewardsView = view === 'list' ? TierList : TierTrack;

  return (
    <>
      <div className="passRewardsBar">
        <h2>Rewards</h2>
        {!isListOnly && <ViewToggle view={view} onChange={setView} />}
      </div>
      <RewardsView
        key={pass.id}
        paid={pass.paidTrack?.tiers ?? []}
        free={pass.freeTrack?.tiers ?? []}
        paidLabel={paidLabel}
        freeLabel={freeLabel}
      />
    </>
  );
}