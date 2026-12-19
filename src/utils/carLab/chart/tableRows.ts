import type { CarLabCar, CarLabPoint, PointFilter, ScaleMode, StatKey } from '@/types/CarLab/carLab';
import type { CarStatsRow, Leader, ProgressRow } from '@/types/CarLab/compare';
import { formatScaled } from '@/utils/carLab/chart/formatScaled';
import { filterPoints } from '@/utils/carLab/compare/pointFilter';
import { buildPoints, findPoint } from '@/utils/carLab/compare/points';
import { STAT_KEYS, formatDelta, scaledValue } from '@/utils/carLab/compare/values';

const MISSING = '—';

// Every point either car has, in upgrade order.
function unionPoints(a: CarLabPoint[], b: CarLabPoint[]): CarLabPoint[] {
  const extra = b.filter((p) => !a.some((q) => q.id === p.id));
  return [...a, ...extra].sort((x, y) => x.order - y.order);
}

function valueAt(
  car: CarLabCar,
  points: CarLabPoint[],
  id: string,
  key: StatKey,
  scale: ScaleMode
): number | null {
  const point = findPoint(points, id);
  return point ? scaledValue(car, point, key, scale) : null;
}

function leaderOf(va: number | null, vb: number | null): Leader | null {
  if (va === null || vb === null) return null;
  if (Math.abs(va - vb) < 1e-9) return 'tie';
  return va > vb ? 'a' : 'b';
}

function show(key: StatKey, value: number | null, scale: ScaleMode): string {
  return value === null ? MISSING : formatScaled(key, value, scale);
}

export function progressRows(
  a: CarLabCar,
  b: CarLabCar,
  key: StatKey,
  scale: ScaleMode,
  filter: PointFilter
): ProgressRow[] {
  const pointsA = filterPoints(buildPoints(a), filter);
  const pointsB = filterPoints(buildPoints(b), filter);
  return unionPoints(pointsA, pointsB).map((point) => {
    const va = valueAt(a, pointsA, point.id, key, scale);
    const vb = valueAt(b, pointsB, point.id, key, scale);
    return {
      id: point.id,
      label: point.label,
      a: show(key, va, scale),
      b: show(key, vb, scale),
      delta: va !== null && vb !== null ? formatDelta(key, va - vb) : MISSING,
      leader: leaderOf(va, vb),
    };
  });
}

export function carStatsRows(car: CarLabCar, scale: ScaleMode, filter: PointFilter): CarStatsRow[] {
  return filterPoints(buildPoints(car), filter).map((point) => ({
    id: point.id,
    label: point.label,
    cells: STAT_KEYS.map((key) => show(key, scaledValue(car, point, key, scale), scale)),
  }));
}