import type { PointFilter, ScaleMode, StatChoice } from '@/types/CarLab/carLab';
import type { ChartView } from '@/types/CarLab/compare';
import Segment from '@/components/CarLab/compare/chart/segment';
import { POINT_FILTERS, POINT_FILTER_LABELS } from '@/utils/carLab/compare/pointFilter';
import { STAT_CHOICES, choiceLabel } from '@/utils/carLab/compare/statChoices';

interface Props {
  stat: StatChoice;
  scale: ScaleMode;
  view: ChartView;
  show: PointFilter;
  canGain: boolean;
  canPct: boolean;
  onStat: (stat: StatChoice) => void;
  onScale: (scale: ScaleMode) => void;
  onView: (view: ChartView) => void;
  onShow: (show: PointFilter) => void;
}

export default function ChartControls(props: Props) {
  const { stat, scale, view, show, canGain, canPct } = props;
  return (
    <div className="carLabToolbar">
      <div className="carLabField">
        <label className="carLabFieldLabel" htmlFor="carLabStat">
          Stat
        </label>
        <select
          id="carLabStat"
          className="carLabSelect"
          value={stat}
          onChange={(event) => props.onStat(event.target.value as StatChoice)}
        >
          {STAT_CHOICES.map((choice) => (
            <option key={choice} value={choice}>
              {choiceLabel(choice)}
            </option>
          ))}
        </select>
      </div>
      <Segment<ScaleMode>
        label="Values"
        value={scale}
        onChange={props.onScale}
        options={[
          { id: 'abs', label: 'Actual' },
          { id: 'gain', label: 'Gain vs stock', disabled: !canGain },
          { id: 'pct', label: '% of stock → gold', disabled: !canPct },
        ]}
      />
      <Segment<PointFilter>
        label="Show"
        value={show}
        onChange={props.onShow}
        options={POINT_FILTERS.map((id) => ({ id, label: POINT_FILTER_LABELS[id] }))}
      />
      <Segment<ChartView>
        label="Chart"
        value={view}
        onChange={props.onView}
        options={[
          { id: 'line', label: 'Line' },
          { id: 'bar', label: 'Bar' },
          { id: 'table', label: 'Table' },
        ]}
      />
    </div>
  );
}