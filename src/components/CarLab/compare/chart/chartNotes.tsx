import type { ScaleMode, StatChoice } from '@/types/CarLab/carLab';
import type { ChartView } from '@/types/CarLab/compare';

interface Props {
  stat: StatChoice;
  scale: ScaleMode;
  view: ChartView;
}

export default function ChartNotes({ stat, scale, view }: Props) {
  return (
    <ul className="carLabNotes">
      {view === 'line' && (
        <li>Each dot is a logged point. Lines never invent values between them.</li>
      )}
      {view === 'line' && stat === 'rank' && <li>Rank is drawn as one solid line.</li>}
      {view === 'bar' && <li>Bars only show points both cars have logged.</li>}
      {view === 'bar' && scale === 'abs' && (
        <li>Bars start at the lowest axis value, not at zero.</li>
      )}
      {view === 'table' && <li>— means not added yet. Bold marks the higher value.</li>}
      <li>Stage points at a star boundary are before imports; star max includes them.</li>
    </ul>
  );
}