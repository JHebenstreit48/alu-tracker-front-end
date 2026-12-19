import type { StatSet } from '@/types/CarLab/carLab';
import { STAT_KEYS } from '@/utils/carLab/compare/values';
import { STAGE_AT_STAR } from '@/utils/carLab/simulator/getStageCaps';

type Raw = Record<string, unknown>;
type TierRow = [number | null, Raw];

const TIER_KEYS = ['oneStar', 'twoStar', 'threeStar', 'fourStar', 'fiveStar', 'sixStar'] as const;

// Full stat set, or undefined when any stat is missing or not logged yet.
function readStageSet(row: Raw): StatSet | undefined {
  const out: Partial<StatSet> = {};
  for (const stat of STAT_KEYS) {
    const value = row[stat];
    if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) return undefined;
    out[stat] = value;
  }
  return out as StatSet;
}

// Rows of one tier from either the array or the map format.
function tierRows(value: unknown): TierRow[] {
  if (Array.isArray(value)) {
    return value.flatMap((item): TierRow[] =>
      item && typeof item === 'object' ? [[null, item as Raw]] : []
    );
  }
  if (value && typeof value === 'object') {
    return Object.entries(value as Raw).flatMap(([key, item]): TierRow[] =>
      item && typeof item === 'object' ? [[Number(key), item as Raw]] : []
    );
  }
  return [];
}

// Tiers above 1★ that restart at 1 get the previous tier's last stage added.
function globalStage(stage: number, tier: number): number {
  const offset = STAGE_AT_STAR[tier - 1] ?? 0;
  return stage <= offset ? stage + offset : stage;
}

export function readStages(raw: Raw, maxStars: number): Record<number, StatSet> {
  const out: Record<number, StatSet> = {};
  const stages = raw.stages;
  if (!stages || typeof stages !== 'object' || Array.isArray(stages)) return out;

  TIER_KEYS.forEach((key, index) => {
    const tier = index + 1;
    if (tier > maxStars) return;
    tierRows((stages as Raw)[key]).forEach(([mapKey, row], position) => {
      const explicit = typeof row.stage === 'number' ? row.stage : mapKey;
      const local = explicit && Number.isFinite(explicit) ? explicit : position + 1;
      const set = readStageSet(row);
      if (set) out[globalStage(local, tier)] = set;
    });
  });
  return out;
}