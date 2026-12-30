import RewardLines from '@/components/events/shared/rewardLines';
import type { StageCondition } from '@/types/events';

export default function StageConditions({ conditions }: { conditions: StageCondition[] }) {
  return (
    <table className="eventTable eventTable--conditions">
      <thead>
        <tr>
          <th scope="col">Condition</th>
          <th scope="col">Car stars</th>
          <th scope="col">Times</th>
          <th scope="col">Reward each time</th>
        </tr>
      </thead>
      <tbody>
        {conditions.map((condition) => {
          const goal = condition.goals.join(' + ');
          return (
            <tr key={goal}>
              <td>{goal}</td>
              <td>{condition.stars ? `${condition.stars}★` : 'Any'}</td>
              <td>{condition.repeats}</td>
              <td>
                <RewardLines rewards={[condition.reward]} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}