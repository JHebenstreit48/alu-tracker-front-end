import type { StatChoice, StatKey } from '@/types/CarLab/carLab';
import { STAT_LABELS } from '@/utils/carLab/compare/values';

export const STAT_CHOICES: readonly StatChoice[] = [
  'rank',
  'all',
  'topSpeed',
  'acceleration',
  'handling',
  'nitro',
];

// The four stats drawn together in the All stats grid; rank stays on its own.
export const GRID_STATS: readonly StatKey[] = ['topSpeed', 'acceleration', 'handling', 'nitro'];

export function choiceLabel(choice: StatChoice): string {
  return choice === 'all' ? 'All stats' : STAT_LABELS[choice];
}