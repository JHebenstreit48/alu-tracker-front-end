import type { ProgressRow } from '@/types/CarLab/compare';
import { kindFromId } from '@/utils/carLab/compare/pointFilter';

interface Props {
  nameA: string;
  nameB: string;
  rows: ProgressRow[];
}

const isCheckpoint = (id: string): boolean => {
  const kind = kindFromId(id);
  return kind === 'star' || kind === 'gold';
};

export default function ProgressTable({ nameA, nameB, rows }: Props) {
  if (rows.length === 0) return <p className="carLabEmpty">No logged points to list yet.</p>;

  return (
    <div className="carLabTableWrap">
      <table className="carLabTable carLabProgressTable">
        <thead>
          <tr>
            <th scope="col">Point</th>
            <th scope="col" className="colA">
              {nameA}
            </th>
            <th scope="col" className="colB">
              {nameB}
            </th>
            <th scope="col">A − B</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className={isCheckpoint(row.id) ? 'isCheckpoint' : undefined}>
              <th scope="row">{row.label}</th>
              <td className="colA">{row.leader === 'a' ? <strong>{row.a}</strong> : row.a}</td>
              <td className="colB">{row.leader === 'b' ? <strong>{row.b}</strong> : row.b}</td>
              <td>{row.delta}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}