import { DEFAULT_GL_STATE } from "@/utils/GarageLevels/storage";
import type { GarageLevelProgressResponse, GarageLevelSyncState } from "@/types/GarageLevels";

export function safeParseJSON(text: string): unknown {
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return {};
  }
}

export function progressToState(rawText: string): GarageLevelSyncState {
  const data = safeParseJSON(rawText) as GarageLevelProgressResponse;
  const p = data.progress || {};

  const rawXp = p.currentGLXp !== undefined ? p.currentGLXp : p.xp ?? 0;
  const rawLevel = p.currentGarageLevel !== undefined ? p.currentGarageLevel : 1;

  const mode =
    typeof p.garageLevelTrackerMode === "string"
      ? p.garageLevelTrackerMode
      : DEFAULT_GL_STATE.garageLevelTrackerMode;

  return {
    currentGarageLevel: Number(rawLevel) || 1,
    currentGLXp: Number(rawXp) || 0,
    garageLevelTrackerMode: mode,
  };
}