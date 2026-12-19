import { useMemo } from 'react';
import type { CarLabCar, PointFilter, ScaleMode, StatChoice } from '@/types/CarLab/carLab';
import CarStatsTable from '@/components/CarLab/compare/table/carStatsTable';
import ProgressTable from '@/components/CarLab/compare/table/progressTable';
import { carStatsRows, progressRows } from '@/utils/carLab/chart/tableRows';

interface Props {
  a: CarLabCar;
  b: CarLabCar;
  stat: StatChoice;
  scale: ScaleMode;
  show: PointFilter;
}

export default function TableView({ a, b, stat, scale, show }: Props) {
  const rows = useMemo(
    () =>
      stat === 'all'
        ? { a: carStatsRows(a, scale, show), b: carStatsRows(b, scale, show), pair: [] }
        : { a: [], b: [], pair: progressRows(a, b, stat, scale, show) },
    [a, b, stat, scale, show]
  );

  if (stat !== 'all') return <ProgressTable nameA={a.name} nameB={b.name} rows={rows.pair} />;

  return (
    <div className="carLabTableStack">
      <CarStatsTable name={a.name} slot="a" rows={rows.a} />
      <CarStatsTable name={b.name} slot="b" rows={rows.b} />
    </div>
  );
}