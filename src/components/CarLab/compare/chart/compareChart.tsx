import type { ReactNode } from 'react';
import type { CarLabCar, PointFilter, ScaleMode, StatChoice } from '@/types/CarLab/carLab';
import type { ChartView } from '@/types/CarLab/compare';
import ChartLegend from '@/components/CarLab/compare/chart/chartLegend';
import ChartNotes from '@/components/CarLab/compare/chart/chartNotes';
import SingleChart from '@/components/CarLab/compare/chart/singleChart';
import StatGrid from '@/components/CarLab/compare/chart/statGrid';
import TableView from '@/components/CarLab/compare/table/tableView';

interface Props {
  a: CarLabCar;
  b: CarLabCar;
  stat: StatChoice;
  scale: ScaleMode;
  view: ChartView;
  show: PointFilter;
}

export default function CompareChart({ a, b, stat, scale, view, show }: Props) {
  let body: ReactNode;
  if (view === 'table') {
    body = <TableView a={a} b={b} stat={stat} scale={scale} show={show} />;
  } else if (stat === 'all') {
    body =
      view === 'line' ? (
        <StatGrid a={a} b={b} scale={scale} show={show} />
      ) : (
        <p className="carLabEmpty">
          The bar chart shows one stat at a time. Pick Rank or a single stat, or switch to Line or
          Table.
        </p>
      );
  } else {
    body = <SingleChart a={a} b={b} stat={stat} scale={scale} view={view} show={show} />;
  }

  return (
    <div>
      <ChartLegend nameA={a.name} nameB={b.name} showKey={view === 'line'} />
      {body}
      <ChartNotes stat={stat} scale={scale} view={view} />
    </div>
  );
}