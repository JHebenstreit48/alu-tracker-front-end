import type { CarLabCar, CarLabPoint } from '@/types/CarLab/carLab';
import type { PointScore, Verdict, VerdictChoice } from '@/types/CarLab/verdict';
import { POINT_FILTER_LABELS } from '@/utils/carLab/compare/pointFilter';
import { starPointId } from '@/utils/carLab/compare/points';
import { SCALE_LABELS } from '@/utils/carLab/compare/scaleOptions';
import { choiceLabel } from '@/utils/carLab/compare/statChoices';
import { verdictNotes } from '@/utils/carLab/compare/verdictNotes';
import { scorePoints } from '@/utils/carLab/compare/verdictScores';
import { overallLine, plural, pointLine } from '@/utils/carLab/compare/verdictText';

function pickKeyScores(scores: PointScore[], pointId?: string): PointScore[] {
  const topStar = scores.filter(({ point }) => point.kind === 'star').pop();
  const topStage = scores.filter(({ point }) => point.kind === 'stage').pop();
  const top = topStar ?? topStage;
  return scores.filter(
    (score) =>
      score === top ||
      score.point.id === pointId ||
      score.point.kind === 'stock' ||
      score.point.kind === 'gold'
  );
}

function focusText({ stat, scale, show }: VerdictChoice, count: number): string {
  const parts = [choiceLabel(stat), SCALE_LABELS[scale]];
  if (show !== 'all') parts.push(POINT_FILTER_LABELS[show]);
  parts.push(plural(count, 'shared data point'));
  return parts.join(' · ');
}

export function buildVerdict(
  a: CarLabCar,
  b: CarLabCar,
  pointsA: CarLabPoint[],
  pointsB: CarLabPoint[],
  choice: VerdictChoice
): Verdict {
  const { stat, scale, pointId } = choice;
  const scores = scorePoints(a, b, pointsA, pointsB, choice);
  const keyScores = pickKeyScores(scores, pointId);
  const topStar = keyScores.filter(({ point }) => point.kind === 'star').pop();

  const isMaxForBoth = [a, b].every((car) => topStar?.point.id === starPointId(car.maxStars));
  const topStarTitle = isMaxForBoth ? 'Max star' : 'Highest shared star';

  const selected = keyScores.filter(({ point }) => point.id === pointId);
  const others = keyScores.filter(({ point }) => point.id !== pointId);

  const lines = [...selected, ...others].map((score) => {
    const label = score === topStar ? `${topStarTitle} (${score.point.label})` : score.point.label;
    const title = selected.includes(score) ? `Selected point, ${label}` : label;
    return pointLine(title, score, a.name, b.name, stat, scale);
  });

  return {
    focus: focusText(choice, scores.length),
    lines,
    overall: scores.length > 0 ? overallLine(scores, a.name, b.name, stat, scale) : null,
    notes: verdictNotes(a, b, choice),
  };
}