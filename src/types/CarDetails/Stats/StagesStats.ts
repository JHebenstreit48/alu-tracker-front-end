export type StageStatLine = {
  stage?: number;
  rank?: number;
  topSpeed?: number;
  acceleration?: number;
  handling?: number;
  nitro?: number;
};

export type StarKey =
  | "oneStar"
  | "twoStar"
  | "threeStar"
  | "fourStar"
  | "fiveStar"
  | "sixStar";

// Each tier can be an array of rows or a map keyed by stage number; both allow partial data.
export type StarStagesValue =
  | StageStatLine[]
  | Partial<Record<number | string, StageStatLine>>;

export type StagesStats = Partial<Record<StarKey, StarStagesValue>>;