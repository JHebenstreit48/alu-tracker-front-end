import { useCallback, useEffect, useRef, useState } from "react";
import { getGarageProgress } from "@/api/garageLevels/getGarageProgress";
import { saveGarageProgress } from "@/api/garageLevels/saveGarageProgress";
import { chooseGarageLevelState } from "@/utils/GarageLevels/chooseGarageLevelState";
import {
  DEFAULT_GL_STATE,
  readGarageLevelsFromLocalStorage,
  writeGarageLevelsToLocalStorage,
} from "@/utils/GarageLevels/storage";
import type { GarageLevelSource, GarageLevelSyncState } from "@/types/GarageLevels";

export { saveGarageProgress as saveToAccount };

export function useUserGarageLevelSync(token: string | null) {
  const [state, setState] = useState<GarageLevelSyncState>(DEFAULT_GL_STATE);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<GarageLevelSource>("default");
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);

      const local = readGarageLevelsFromLocalStorage();
      const remote = token ? await getGarageProgress(token) : null;
      const choice = chooseGarageLevelState(remote, local);

      if (choice.migrate && token) void saveGarageProgress(token, choice.state);

      if (!cancelled) {
        writeGarageLevelsToLocalStorage(choice.state);
        setState(choice.state);
        setSource(choice.source);
        setLoading(false);
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [token]);

  // =============================
  // Save: local now, account after a debounce
  // =============================
  const save = useCallback(
    (next: GarageLevelSyncState, debounceMs = 800) => {
      writeGarageLevelsToLocalStorage(next);
      setState(next);

      if (!token) return;

      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => {
        void saveGarageProgress(token, next);
      }, debounceMs);
    },
    [token]
  );

  useEffect(() => {
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, []);

  return {
    ...state,
    loading,
    source,
    save,
  };
}