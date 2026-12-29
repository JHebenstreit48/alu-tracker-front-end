import PassOptionCard from '@/components/passes/legend/passOptionCard';
import MissionList from '@/components/passes/shared/missionList';
import PassRewards from '@/components/passes/shared/passRewards';
import type { Pass } from '@/types/passes';

export default function LegendPassView({ pass }: { pass: Pass }) {
  const { normal, ultimate } = pass.paidTrack ?? {};
  const episodes = pass.missions ?? [];

  return (
    <>
      <div className="passOptions">
        {normal && <PassOptionCard pass={pass} option={normal} />}
        {ultimate && <PassOptionCard pass={pass} option={ultimate} />}
      </div>
      {(normal || ultimate) && (
        <p className="passNote">US prices before tax. Your price may differ by country or state.</p>
      )}

      <PassRewards pass={pass} paidLabel="Legend Pass" freeLabel="Free Pass" />

      {episodes.length > 0 && (
        <>
          <h2 className="passHeading">Season Missions</h2>
          <MissionList key={pass.id} episodes={episodes} points={pass.missionPoints ?? ''} />
        </>
      )}
    </>
  );
}