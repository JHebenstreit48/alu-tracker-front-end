import type { CarStatsRow, Slot } from '@/types/CarLab/compare';
import { seriesClass } from '@/utils/carLab/chart/chartGeometry';
import { kindFromId } from '@/utils/carLab/compare/pointFilter';
import { STAT_KEYS, STAT_LABELS } from '@/utils/carLab/compare/values';

interface Props {
  name: string;
  slot: Slot;
  rows: CarStatsRow[];
}

const isCheckpoint = (id: string): boolean => {
  const kind = kindFromId(id);
  return kind === 'star' || kind === 'gold';
};

export default function CarStatsTable({ name, slot, rows }: Props) {
  return (
    <section>
      <h4 className={`carLabCarStatsTitle ${seriesClass(slot)}`}>{name}</h4>
      {rows.length === 0 ? (
        <p className="carLabEmpty">No logged points to list yet.</p>
      ) : (
        <div className="carLabTableWrap">
          <table className="carLabTable carLabProgressTable">
            <thead>
              <tr>
                <th scope="col">Point</th>
                {STAT_KEYS.map((key) => (
                  <th key={key} scope="col">
                    {STAT_LABELS[key]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className={isCheckpoint(row.id) ? 'isCheckpoint' : undefined}>
                  <th scope="row">{row.label}</th>
                  {row.cells.map((cell, index) => (
                    <td key={STAT_KEYS[index]}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}