import MissionList from '@/components/passes/shared/missionList';
import PassOptionCard from '@/components/passes/shared/passOptionCard';
import PassRewards from '@/components/passes/shared/passRewards';
import type { Pass } from '@/types/passes';

export default function PassView({ pass, missionsTitle }: { pass: Pass; missionsTitle: string }) {
  const { normal, ultimate } = pass.paidTrack ?? {};
  const hasMissions = (pass.missions ?? []).length > 0;

  return (
    <>
      <div className="passOptions">
        {normal && <PassOptionCard pass={pass} option={normal} />}
        {ultimate && <PassOptionCard pass={pass} option={ultimate} />}
      </div>
      {(normal || ultimate) && (
        <p className="passNote">US prices before tax. Your price may differ by country or state.</p>
      )}

      <PassRewards pass={pass} paidLabel={normal?.name ?? 'Paid Pass'} freeLabel="Free Pass" />

      {hasMissions && (
        <>
          <h2 className="passHeading">{missionsTitle}</h2>
          <MissionList key={pass.id} pass={pass} />
        </>
      )}
    </>
  );
}