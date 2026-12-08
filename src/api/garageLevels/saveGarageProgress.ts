import { USER_API_BASE } from "@/api/garageLevels/userApiBase";
import type { GarageLevelSyncState } from "@/types/GarageLevels";

export async function saveGarageProgress(token: string, state: GarageLevelSyncState): Promise<void> {
  if (!USER_API_BASE) {
    console.error("[useUserGarageLevelSync] save skipped: missing VITE_USER_API_URL");
    return;
  }

  try {
    const body = {
      xp: state.currentGLXp,
      currentGLXp: state.currentGLXp,
      currentGarageLevel: state.currentGarageLevel,
      garageLevelTrackerMode: state.garageLevelTrackerMode,
    };

    const res = await fetch(`${USER_API_BASE}/api/users/save-progress`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      credentials: "include",
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const rawText = await res.text();
      console.error("[useUserGarageLevelSync] save non-OK", {
        status: res.status,
        preview: rawText.slice(0, 200),
      });
    }
  } catch (err) {
    console.error("[useUserGarageLevelSync] save error:", err);
  }
}