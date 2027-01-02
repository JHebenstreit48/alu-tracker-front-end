import type { CarLabCar, StatKey } from '@/types/CarLab/carLab';
import type { VerdictChoice } from '@/types/CarLab/verdict';
import { STAT_LABELS, formatDelta } from '@/utils/carLab/compare/values';

interface DataCheck {
  missing: string;
  has: (car: CarLabCar) => boolean;
}

const STOCK: DataCheck = {
  missing: 'Stock is not added yet',
  has: (car) => Boolean(car.stock),
};

const GOLD: DataCheck = {
  missing: 'Gold max is not added yet',
  has: (car) => Boolean(car.gold),
};

const STAGES: DataCheck = {
  missing: 'Stages are not added yet',
  has: (car) => Object.keys(car.stages).length > 0,
};

const STARS: DataCheck = {
  missing: 'Star levels are not added yet',
  has: (car) => Object.keys(car.checkpoints).length > 0,
};

function growthNote(a: CarLabCar, b: CarLabCar, key: StatKey): string | null {
  if (!a.stock || !a.gold || !b.stock || !b.gold) return null;
  const gainA = formatDelta(key, a.gold[key] - a.stock[key]);
  const gainB = formatDelta(key, b.gold[key] - b.stock[key]);
  return `${STAT_LABELS[key]} growth from stock to gold max: ${a.name} ${gainA}, ${b.name} ${gainB}.`;
}

export function verdictNotes(
  a: CarLabCar,
  b: CarLabCar,
  { stat, scale, show }: VerdictChoice
): string[] {
  const checks = [STOCK, GOLD];
  if (show === 'stages') checks.push(STAGES);
  if (show === 'stars') checks.push(STARS);

  const notes = checks.flatMap(({ missing, has }) =>
    [a, b]
      .filter((car) => !has(car))
      .map((car) => `${missing} for ${car.name}, so that is not compared.`)
  );

  if (a.carClass !== b.carClass) {
    notes.push(
      `${a.name} is class ${a.carClass} and ${b.name} is class ${b.carClass}, so raw stats are not like-for-like.`
    );
  }

  const growth = scale === 'abs' ? growthNote(a, b, stat === 'all' ? 'rank' : stat) : null;
  if (growth) notes.push(growth);
  return notes;
}