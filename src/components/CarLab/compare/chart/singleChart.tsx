import { useMemo } from 'react';
import type { CarLabCar, PointFilter, ScaleMode, StatKey } from '@/types/CarLab/carLab';
import type { ChartView } from '@/types/CarLab/compare';
import BarChartSvg from '@/components/CarLab/compare/svg/barChartSvg';
import LineChartSvg from '@/components/CarLab/compare/svg/lineChartSvg';
import { layoutBars } from '@/utils/carLab/chart/barLayout';
import { layoutLine } from '@/utils/carLab/chart/lineLayout';
import { STAT_LABELS } from '@/utils/carLab/compare/values';

interface Props {
  a: CarLabCar;
  b: CarLabCar;
  stat: StatKey;
  scale: ScaleMode;
  view: Exclude<ChartView, 'table'>;
  show: PointFilter;
}

export default function SingleChart({ a, b, stat, scale, view, show }: Props) {
  const layout = useMemo(
    () =>
      view === 'line'
        ? { line: layoutLine(a, b, stat, scale, show), bars: null }
        : { line: null, bars: layoutBars(a, b, stat, scale, show) },
    [a, b, stat, scale, view, show]
  );
  const label = `${STAT_LABELS[stat]} for ${a.name} and ${b.name}`;

  if (!layout.line && !layout.bars) {
    return (
      <p className="carLabEmpty">
        Not enough data to draw this chart. Try Actual values, or another stat or view.
      </p>
    );
  }

  return (
    <div className="carLabChart">
      {layout.line && <LineChartSvg layout={layout.line} label={label} />}
      {layout.bars && <BarChartSvg layout={layout.bars} label={label} />}
    </div>
  );
}