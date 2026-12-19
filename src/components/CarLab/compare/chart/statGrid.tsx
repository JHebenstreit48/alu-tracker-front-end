import { useMemo } from 'react';
import type { CarLabCar, PointFilter, ScaleMode } from '@/types/CarLab/carLab';
import LineChartSvg from '@/components/CarLab/compare/svg/lineChartSvg';
import { layoutLine } from '@/utils/carLab/chart/lineLayout';
import { GRID_STATS } from '@/utils/carLab/compare/statChoices';
import { STAT_LABELS } from '@/utils/carLab/compare/values';

interface Props {
  a: CarLabCar;
  b: CarLabCar;
  scale: ScaleMode;
  show: PointFilter;
}

export default function StatGrid({ a, b, scale, show }: Props) {
  const charts = useMemo(
    () => GRID_STATS.map((key) => ({ key, layout: layoutLine(a, b, key, scale, show) })),
    [a, b, scale, show]
  );

  return (
    <div className="carLabStatGrid">
      {charts.map(({ key, layout }) => (
        <figure key={key} className="carLabMiniChart">
          <figcaption className="carLabMiniTitle">{STAT_LABELS[key]}</figcaption>
          {layout ? (
            <LineChartSvg layout={layout} label={`${STAT_LABELS[key]} for ${a.name} and ${b.name}`} />
          ) : (
            <p className="carLabEmpty">Not enough data yet.</p>
          )}
        </figure>
      ))}
    </div>
  );
}