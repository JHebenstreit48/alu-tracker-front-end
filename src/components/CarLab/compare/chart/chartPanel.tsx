import type { CarLabCar } from '@/types/CarLab/carLab';
import type { CompareState } from '@/hooks/carLab/compare/useCompareState';
import ChartControls from '@/components/CarLab/compare/chart/chartControls';
import CompareChart from '@/components/CarLab/compare/chart/compareChart';
import { resolveScale } from '@/utils/carLab/compare/scaleOptions';

interface Props {
  a: CarLabCar;
  b: CarLabCar;
  state: CompareState;
}

export default function ChartPanel({ a, b, state }: Props) {
  const { canGain, canPct, scale } = resolveScale(a, b, state.scale);

  return (
    <section className="carLabPanel">
      <ChartControls
        stat={state.stat}
        scale={scale}
        view={state.view}
        show={state.show}
        canGain={canGain}
        canPct={canPct}
        onStat={state.setStat}
        onScale={state.setScale}
        onView={state.setView}
        onShow={state.setShow}
      />
      <CompareChart a={a} b={b} stat={state.stat} scale={scale} view={state.view} show={state.show} />
    </section>
  );
}