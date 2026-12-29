import RewardLines from '@/components/events/shared/rewardLines';
import type { LeaderboardRow } from '@/types/events';

export default function StageLeaderboard({ rows }: { rows: LeaderboardRow[] }) {
  return (
    <table className="eventTable eventTable--rewards">
      <thead>
        <tr>
          <th scope="col">Position</th>
          <th scope="col">Reward</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.position}>
            <th scope="row">{row.position}</th>
            <td>
              <RewardLines rewards={row.rewards} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}