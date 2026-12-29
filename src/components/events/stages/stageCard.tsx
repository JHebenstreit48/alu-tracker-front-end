import CarLink from '@/components/events/shared/carLink';
import StageConditions from '@/components/events/stages/stageConditions';
import StageLeaderboard from '@/components/events/stages/stageLeaderboard';
import type { CarNames, Stage } from '@/types/events';
import { formatDate } from '@/utils/passes';

export default function StageCard({ stage, names }: { stage: Stage; names: CarNames }) {
  const details = [
    { label: 'Mode', value: stage.mode },
    { label: 'Tickets', value: stage.tickets },
    { label: 'Opens', value: formatDate(stage.opens) },
    { label: 'Conditions needed', value: stage.conditionsRequired },
  ].filter((detail) => detail.value !== undefined && detail.value !== '');

  return (
    <details className="eventStage">
      <summary>
        Stage {stage.stage}
        {stage.track && `: ${stage.track}`}
        {stage.ranked && ' (ranked)'}
      </summary>
      <dl className="eventStage__details">
        <div>
          <dt>Car</dt>
          <dd>
            <CarLink carKey={stage.car} names={names} />
            {stage.carAccess && ` (${stage.carAccess})`}
          </dd>
        </div>
        {details.map((detail) => (
          <div key={detail.label}>
            <dt>{detail.label}</dt>
            <dd>{detail.value}</dd>
          </div>
        ))}
      </dl>
      {stage.conditions && <StageConditions conditions={stage.conditions} />}
      {stage.leaderboard && <StageLeaderboard rows={stage.leaderboard} />}
    </details>
  );
}