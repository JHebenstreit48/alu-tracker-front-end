import EventSummary from '@/components/events/eventSummary';
import RewardTable from '@/components/events/shared/rewardTable';
import StageCard from '@/components/events/stages/stageCard';
import { useCarNames } from '@/hooks/events';
import type { GameEvent } from '@/types/events';
import { getEventCarKeys } from '@/utils/events';

export default function EventView({ event }: { event: GameEvent }) {
  const names = useCarNames(event, getEventCarKeys(event));
  const stages = event.stages ?? [];
  const progression = event.progression ?? [];
  const milestones = event.milestones ?? [];
  const isEmpty = !stages.length && !progression.length && !milestones.length;

  return (
    <>
      <EventSummary event={event} names={names} />
      {isEmpty && <p className="eventNote">Stages and rewards are being added.</p>}

      {milestones.length > 0 && (
        <RewardTable
          title="Milestones"
          heading={event.points ?? 'Points'}
          rows={milestones.map((row) => ({
            label: row.points.toLocaleString('en-US'),
            rewards: row.rewards,
          }))}
        />
      )}

      {stages.length > 0 && (
        <>
          <h2 className="eventHeading">Stages</h2>
          <div className="eventStages">
            {stages.map((stage) => (
              <StageCard key={stage.stage} stage={stage} names={names} />
            ))}
          </div>
        </>
      )}

      {progression.length > 0 && (
        <RewardTable
          title="Progression Rewards"
          heading="Conditions"
          rows={progression.map((row) => ({
            label: String(row.conditions),
            rewards: row.rewards,
          }))}
        />
      )}
    </>
  );
}