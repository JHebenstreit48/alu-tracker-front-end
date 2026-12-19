import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { PointFilter, ScaleMode, StatChoice } from '@/types/CarLab/carLab';
import type { ChartView, Slot } from '@/types/CarLab/compare';
import { POINT_FILTERS } from '@/utils/carLab/compare/pointFilter';
import { STAT_CHOICES } from '@/utils/carLab/compare/statChoices';

const SCALES: readonly ScaleMode[] = ['abs', 'gain', 'pct'];
const VIEWS: readonly ChartView[] = ['line', 'bar', 'table'];

function pick<T extends string>(value: string | null, allowed: readonly T[], fallback: T): T {
  return allowed.find((option) => option === value) ?? fallback;
}

export function useCompareState() {
  const [params, setParams] = useSearchParams();

  const update = useCallback(
    (key: string, value: string | null) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value) next.set(key, value);
          else next.delete(key);
          return next;
        },
        { replace: true }
      );
    },
    [setParams]
  );

  return {
    a: params.get('a'),
    b: params.get('b'),
    point: params.get('p'),
    stat: pick<StatChoice>(params.get('k'), STAT_CHOICES, 'rank'),
    scale: pick<ScaleMode>(params.get('scale'), SCALES, 'abs'),
    view: pick<ChartView>(params.get('view'), VIEWS, 'line'),
    show: pick<PointFilter>(params.get('show'), POINT_FILTERS, 'all'),
    setCar: (slot: Slot, slug: string | null) => update(slot, slug),
    setPoint: (id: string) => update('p', id),
    setStat: (choice: StatChoice) => update('k', choice),
    setScale: (scale: ScaleMode) => update('scale', scale),
    setView: (view: ChartView) => update('view', view),
    setShow: (show: PointFilter) => update('show', show === 'all' ? null : show),
  };
}

export type CompareState = ReturnType<typeof useCompareState>;