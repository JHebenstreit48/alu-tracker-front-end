import type { CarLabPoint, PointFilter, ScaleMode, StatChoice } from '@/types/CarLab/carLab';

export interface VerdictChoice {
  stat: StatChoice;
  scale: ScaleMode;
  show: PointFilter;
  pointId?: string;
}

export interface PointScore {
  point: CarLabPoint;
  a: number;
  b: number;
  textA: string;
  textB: string;
}

export interface Verdict {
  focus: string;
  lines: string[];
  overall: string | null;
  notes: string[];
}