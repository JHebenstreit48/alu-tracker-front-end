export type EventReward = {
  type: string;
  name?: string;
  normalizedKey?: string;
  amount?: number;
  class?: string;
  stars?: number;
};

export type StageCondition = {
  goals: string[];
  repeats: number;
  reward: EventReward;
  stars?: number;
};

export type LeaderboardRow = { position: string; rewards: EventReward[] };

export type Stage = {
  stage: number;
  opens?: string;
  conditionsRequired?: number;
  car: string;
  carAccess?: string;
  track?: string;
  mode?: string;
  tickets?: number;
  ranked?: boolean;
  conditions?: StageCondition[];
  leaderboard?: LeaderboardRow[];
};

export type GameEvent = {
  id: string;
  eventType: string;
  name: string;
  seasonId?: string;
  start?: string;
  end?: string;
  mainCar?: string;
  supportCars?: string[];
  currency?: string;
  points?: string;
  passId?: string;
  shopId?: string;
  stages?: Stage[];
  progression?: { conditions: number; rewards: EventReward[] }[];
  milestones?: { points: number; rewards: EventReward[] }[];
};

export type RewardRow = { label: string; rewards: EventReward[] };

export type CarNames = Record<string, string>;