import type { CarLabCar, CarLabPoint, PointKind, ScaleMode, StatKey } from '@/types/CarLab/carLab';
import type { PointScore, VerdictChoice } from '@/types/CarLab/verdict';
import { formatScaled } from '@/utils/carLab/chart/formatScaled';
import { filterPoints } from '@/utils/carLab/compare/pointFilter';
import { findPoint, sharedPoints } from '@/utils/carLab/compare/points';
import { STAT_KEYS, scaledValue } from '@/utils/carLab/compare/values';

const ALWAYS_EQUAL: Record<ScaleMode, readonly PointKind[]> = {
  abs: [],
  gain: ['stock'],
  pct: ['stock', 'gold'],
};

function scorePoint(
  a: CarLabCar,
  b: CarLabCar,
  pa: CarLabPoint,
  pb: CarLabPoint,
  keys: readonly StatKey[],
  scale: ScaleMode
): PointScore | null {
  const score: PointScore = { point: pa, a: 0, b: 0, textA: '', textB: '' };
  let compared = 0;

  keys.forEach((key) => {
    const va = scaledValue(a, pa, key, scale);
    const vb = scaledValue(b, pb, key, scale);
    if (va === null || vb === null) return;
    compared += 1;
    score.textA = formatScaled(key, va, scale);
    score.textB = formatScaled(key, vb, scale);
    if (score.textA === score.textB) return;
    if (va > vb) score.a += 1;
    else score.b += 1;
  });

  return compared > 0 ? score : null;
}

export function scorePoints(
  a: CarLabCar,
  b: CarLabCar,
  pointsA: CarLabPoint[],
  pointsB: CarLabPoint[],
  { stat, scale, show }: VerdictChoice
): PointScore[] {
  const keys = stat === 'all' ? STAT_KEYS : [stat];
  const shared = filterPoints(sharedPoints(pointsA, pointsB), show).filter(
    (point) => !ALWAYS_EQUAL[scale].includes(point.kind)
  );

  return shared.flatMap((point) => {
    const pb = findPoint(pointsB, point.id);
    const score = pb ? scorePoint(a, b, point, pb, keys, scale) : null;
    return score ? [score] : [];
  });
}