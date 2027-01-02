import type { CarLabPoint } from '@/types/CarLab/carLab';
import type { Leader, StatRow } from '@/types/CarLab/compare';
import { STAT_KEYS } from '@/utils/carLab/compare/values';

const EPSILON = 1e-9;

export function compareStats(a: CarLabPoint, b: CarLabPoint): StatRow[] {
  return STAT_KEYS.map((key) => {
    const left = a.stats[key];
    const right = b.stats[key];
    const delta = left - right;
    const leader: Leader = Math.abs(delta) < EPSILON ? 'tie' : delta > 0 ? 'a' : 'b';
    return { key, a: left, b: right, delta, leader };
  });
}