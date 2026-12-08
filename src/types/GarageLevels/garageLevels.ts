export interface GarageLevelStats {
  loading: boolean;
  error?: string;
  currentLevel: number;
  currentXp: number;
  nextLevel: number | null;
  xpToNext: number;
  xpWithinLevelPercent: number; // 0–100, progress inside current level
  levelPercent: number;         // 0–100, currentLevel / maxLevel
  overallPercent: number;       // 0–100, overall progress toward max
}

export type GarageLevelSyncState = {
  currentGarageLevel: number;
  currentGLXp: number;
  garageLevelTrackerMode: string;
};

export type GarageLevelBackendProgress = {
  xp?: number;
  currentGarageLevel?: number;
  currentGLXp?: number;
  garageLevelTrackerMode?: string;
};

export type GarageLevelProgressResponse = {
  progress?: GarageLevelBackendProgress;
};

export type GarageLevelSource = "firebase" | "localStorage" | "default";