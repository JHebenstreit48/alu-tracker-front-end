import { DEFAULT_GL_STATE, isDefaultGarageLevelState } from "@/utils/GarageLevels/storage";
import type { GarageLevelSource, GarageLevelSyncState } from "@/types/GarageLevels";

type GarageLevelChoice = {
  state: GarageLevelSyncState;
  source: GarageLevelSource;
  migrate: boolean;
};

export function chooseGarageLevelState(
  remote: GarageLevelSyncState | null,
  local: GarageLevelSyncState | null
): GarageLevelChoice {
  if (remote && local && isDefaultGarageLevelState(remote) && !isDefaultGarageLevelState(local)) {
    return { state: local, source: "localStorage", migrate: true };
  }
  if (remote) return { state: remote, source: "firebase", migrate: false };
  if (local) return { state: local, source: "localStorage", migrate: false };
  return { state: DEFAULT_GL_STATE, source: "default", migrate: false };
}