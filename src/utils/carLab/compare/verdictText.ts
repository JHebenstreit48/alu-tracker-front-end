import type { ScaleMode, StatChoice } from '@/types/CarLab/carLab';
import type { PointScore } from '@/types/CarLab/verdict';
import { choiceLabel } from '@/utils/carLab/compare/statChoices';

const LEADS: Record<ScaleMode, string> = {
  abs: 'leads',
  gain: 'gained more',
  pct: 'is further along',
};

const AHEAD_OVERALL: Record<ScaleMode, string> = {
  abs: 'comes out ahead',
  gain: 'gains more overall',
  pct: 'is further along overall',
};

const AHEAD_IN_STAT: Record<ScaleMode, (stat: string) => string> = {
  abs: (stat) => `has the higher ${stat}`,
  gain: (stat) => `gains more ${stat}`,
  pct: (stat) => `is further along its own ${stat} upgrades`,
};

export function plural(count: number, word: string): string {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}

export function pointLine(
  title: string,
  score: PointScore,
  nameA: string,
  nameB: string,
  stat: StatChoice,
  scale: ScaleMode
): string {
  if (score.a === score.b) {
    if (stat !== 'all') return `${title}: even at ${score.textA}.`;
    return score.a === 0
      ? `${title}: even on every stat.`
      : `${title}: even, ${plural(score.a, 'stat')} each.`;
  }

  const isA = score.a > score.b;
  const winner = `${title}: ${isA ? nameA : nameB} ${LEADS[scale]}`;
  if (stat === 'all') {
    return `${winner}, ${plural(Math.max(score.a, score.b), 'stat')} to ${Math.min(score.a, score.b)}.`;
  }
  return `${winner}, ${isA ? score.textA : score.textB} to ${isA ? score.textB : score.textA}.`;
}

export function overallLine(
  scores: PointScore[],
  nameA: string,
  nameB: string,
  stat: StatChoice,
  scale: ScaleMode
): string {
  const count = scores.length;
  const winsA = scores.reduce((sum, score) => sum + score.a, 0);
  const winsB = scores.reduce((sum, score) => sum + score.b, 0);
  const high = Math.max(winsA, winsB);
  const low = Math.min(winsA, winsB);
  const winner = winsA > winsB ? nameA : nameB;
  const points = plural(count, 'shared data point');

  if (stat === 'all') {
    const detail = `${plural(high, 'stat win')} to ${low} across ${points}`;
    return high === low
      ? `Overall: too close to call (${detail}).`
      : `Overall: ${winner} ${AHEAD_OVERALL[scale]} (${detail}).`;
  }

  const name = choiceLabel(stat).toLowerCase();
  if (high === low) return `Overall: even on ${name} across ${points}.`;
  return `Overall: ${winner} ${AHEAD_IN_STAT[scale](name)} at ${high} of ${points}.`;
}