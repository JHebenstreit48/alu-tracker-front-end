import { useMemo } from 'react';
import CarSlotPanel from '@/components/CarLab/compare/cars/carSlotPanel';
import ChartPanel from '@/components/CarLab/compare/chart/chartPanel';
import DataNotice from '@/components/CarLab/compare/notice/dataNotice';
import CompareSummary from '@/components/CarLab/compare/results/compareSummary';
import PointSelect from '@/components/CarLab/compare/results/pointSelect';
import ResultsTable from '@/components/CarLab/compare/results/resultsTable';
import { useComparePair } from '@/hooks/carLab/compare/useComparePair';
import { useCompareState } from '@/hooks/carLab/compare/useCompareState';
import { compareStats } from '@/utils/carLab/compare/compareRows';
import { findPoint } from '@/utils/carLab/compare/points';
import { buildVerdict } from '@/utils/carLab/compare/verdict';

export default function CarComparison() {
  const state = useCompareState();
  const pair = useComparePair(state.a, state.b, state.point);
  const { carA, carB, active, pointsA, pointsB } = pair;
  const a = carA.car;
  const b = carB.car;

  const verdict = useMemo(
    () => (a && b ? buildVerdict(a, b, pointsA, pointsB) : null),
    [a, b, pointsA, pointsB]
  );
  const pa = active ? findPoint(pointsA, active.id) : undefined;
  const pb = active ? findPoint(pointsB, active.id) : undefined;

  let hint: string | null = null;
  if (!state.a || !state.b) hint = 'Pick two cars to start comparing.';
  else if (carA.loading || carB.loading) hint = 'Loading car data…';

  return (
    <div className="carLabCompare">
      <div className="carLabCompareCars">
        <CarSlotPanel
          slot="a"
          items={pair.items}
          value={state.a}
          exclude={state.b}
          item={pair.itemA}
          car={a}
          loading={carA.loading}
          error={carA.error}
          onChange={(slug) => state.setCar('a', slug)}
        />
        <CarSlotPanel
          slot="b"
          items={pair.items}
          value={state.b}
          exclude={state.a}
          item={pair.itemB}
          car={b}
          loading={carB.loading}
          error={carB.error}
          onChange={(slug) => state.setCar('b', slug)}
        />
      </div>
      <div className="carLabCompareStage">
        <DataNotice carCount={pair.items.length} />
        {pair.listError && <p className="carLabPanel carLabEmpty">{pair.listError}</p>}
        {hint && <p className="carLabPanel carLabEmpty">{hint}</p>}
        {a && b && verdict && (
          <>
            <section className="carLabPanel">
              {pa && pb ? (
                <>
                  <PointSelect points={pair.shared} value={active?.id} onChange={state.setPoint} />
                  <ResultsTable
                    nameA={a.name}
                    nameB={b.name}
                    pointLabel={pa.label}
                    rows={compareStats(pa, pb)}
                  />
                </>
              ) : (
                <p className="carLabEmpty">
                  These two cars have no data point in common yet, so there is nothing to compare
                  side by side.
                </p>
              )}
              <CompareSummary verdict={verdict} />
            </section>
            <ChartPanel a={a} b={b} state={state} />
          </>
        )}
      </div>
    </div>
  );
}