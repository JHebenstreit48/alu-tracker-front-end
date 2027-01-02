import { useMemo } from 'react';
import type { useComparePair } from '@/hooks/carLab/compare/useComparePair';
import type { CompareState } from '@/hooks/carLab/compare/useCompareState';
import type { Verdict } from '@/types/CarLab/verdict';
import { resolveScale } from '@/utils/carLab/compare/scaleOptions';
import { buildVerdict } from '@/utils/carLab/compare/verdict';

type ComparePair = ReturnType<typeof useComparePair>;

export function useVerdict(pair: ComparePair, state: CompareState): Verdict | null {
  const { pointsA, pointsB, active } = pair;
  const { stat, scale, show } = state;
  const a = pair.carA.car;
  const b = pair.carB.car;
  const pointId = active?.id;

  return useMemo(() => {
    if (!a || !b) return null;
    const choice = { stat, scale: resolveScale(a, b, scale).scale, show, pointId };
    return buildVerdict(a, b, pointsA, pointsB, choice);
  }, [a, b, pointsA, pointsB, stat, scale, show, pointId]);
}