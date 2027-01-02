import type { CarLabCar, ScaleMode } from '@/types/CarLab/carLab';

export const SCALE_LABELS: Record<ScaleMode, string> = {
  abs: 'Actual',
  gain: 'Gain vs stock',
  pct: '% of stock → gold',
};

export interface ScaleOptions {
  canGain: boolean;
  canPct: boolean;
  scale: ScaleMode;
}

export function resolveScale(a: CarLabCar, b: CarLabCar, wanted: ScaleMode): ScaleOptions {
  const canGain = Boolean(a.stock && b.stock);
  const canPct = canGain && Boolean(a.gold && b.gold);
  const isBlocked = (wanted === 'gain' && !canGain) || (wanted === 'pct' && !canPct);
  return { canGain, canPct, scale: isBlocked ? 'abs' : wanted };
}