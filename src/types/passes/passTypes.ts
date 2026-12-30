export type PassType = 'legend' | 'spotlight' | 'bonus';

export type Reward = {
  type: string;
  name?: string;
  normalizedKey?: string;
  amount?: number;
  percent?: number;
  class?: string;
  stars?: number;
};

export type Tier = { tier: number; rewards: Reward[] };

export type Price = { platforms: string[]; region: string; amount: number; currency: string };

export type PassOption = {
  name: string;
  prices: Price[];
  benefits: string[];
  instantThroughTier?: number;
  guaranteedCars?: string[];
};

export type Track = { tiers: Tier[]; normal?: PassOption; ultimate?: PassOption };

export type Mission = { objective: string; points?: number; rank?: number; car?: string };

export type Episode = {
  episode: number;
  name?: string;
  unlocks?: string;
  completionRewards: Reward[];
  missions: Mission[];
};

export type Pass = {
  id: string;
  passType: PassType;
  name: string;
  start?: string;
  end?: string;
  missionPoints?: string;
  freeTrack?: Track;
  paidTrack?: Track;
  missions?: Episode[];
  prices?: Price[];
  durationDays?: number;
  benefits?: string[];
};