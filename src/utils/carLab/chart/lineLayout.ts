import type { CarLabCar, PointFilter, ScaleMode, StatKey } from '@/types/CarLab/carLab';
import type { ChartDot, ChartSegment, LineLayout, LineSeries, Slot } from '@/types/CarLab/compare';
import { niceDomain, stageTicks, xForStage, yFor, yTicksFor } from '@/utils/carLab/chart/chartGeometry';
import { formatScaled } from '@/utils/carLab/chart/formatScaled';
import { filterIds, filterPoints } from '@/utils/carLab/compare/pointFilter';
import { buildLadder, buildPoints, isNextStep } from '@/utils/carLab/compare/points';
import { scaledValue } from '@/utils/carLab/compare/values';

interface Sample {
  id: string;
  x: number;
  label: string;
  value: number;
}

function sample(car: CarLabCar, key: StatKey, scale: ScaleMode, filter: PointFilter): Sample[] {
  return filterPoints(buildPoints(car), filter).flatMap((point) => {
    const value = scaledValue(car, point, key, scale);
    return value === null ? [] : [{ id: point.id, x: point.x, label: point.label, value }];
  });
}

export function layoutLine(
  a: CarLabCar,
  b: CarLabCar,
  key: StatKey,
  scale: ScaleMode,
  filter: PointFilter = 'all'
): LineLayout | null {
  const entries: [Slot, CarLabCar, Sample[]][] = [
    ['a', a, sample(a, key, scale, filter)],
    ['b', b, sample(b, key, scale, filter)],
  ];
  const values = entries.flatMap(([, , samples]) => samples.map((s) => s.value));
  if (values.length === 0) return null;
  const domain = niceDomain(values);

  const series: LineSeries[] = entries.map(([slot, car, samples]) => {
    const ladder = filterIds([...buildLadder(car.maxStars), 'gold'], filter);
    const dots: ChartDot[] = samples.map((s) => ({
      id: s.id,
      cx: xForStage(s.x),
      cy: yFor(domain, s.value),
      text: `${car.name} · ${s.label}: ${formatScaled(key, s.value, scale)}`,
    }));
    // Rank is one summary number, so its line is never broken into gaps.
    const segments: ChartSegment[] = dots.slice(1).map((dot, index) => {
      const from = dots[index];
      return {
        d: `M${from.cx} ${from.cy}L${dot.cx} ${dot.cy}`,
        gap: key !== 'rank' && !isNextStep(ladder, from.id, dot.id),
      };
    });
    return { slot, segments, dots };
  });

  return {
    xTicks: stageTicks(),
    yTicks: yTicksFor(domain, key, scale),
    series,
  };
}