import RewardLines from '@/components/events/shared/rewardLines';
import type { RewardRow } from '@/types/events';

interface Props {
  title: string;
  heading: string;
  rows: RewardRow[];
}

export default function RewardTable({ title, heading, rows }: Props) {
  const half = Math.ceil(rows.length / 2);
  const groups = [rows.slice(0, half), rows.slice(half)].filter((group) => group.length);

  return (
    <>
      <h2 className="eventHeading">{title}</h2>
      <div className="eventTables">
        {groups.map((group) => (
          <table key={group[0].label} className="eventTable eventTable--rewards">
            <thead>
              <tr>
                <th scope="col">{heading}</th>
                <th scope="col">Reward</th>
              </tr>
            </thead>
            <tbody>
              {group.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>
                    <RewardLines rewards={row.rewards} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
    </>
  );
}