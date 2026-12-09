import { USER_API_BASE } from "@/api/garageLevels/userApiBase";
import { progressToState } from "@/utils/GarageLevels/parseProgress";
import type { GarageLevelSyncState } from "@/types/GarageLevels";

export async function getGarageProgress(token: string): Promise<GarageLevelSyncState | null> {
  if (!USER_API_BASE) {
    console.error(
      "[useUserGarageLevelSync] VITE_USER_API_URL is missing. Garage progress fetch would hit Netlify and return HTML."
    );
    return null;
  }

  try {
    const res = await fetch(`${USER_API_BASE}/api/users/get-progress`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      credentials: "include",
    });

    const contentType = res.headers.get("content-type") || "";
    const rawText = await res.text();

    if (!res.ok) {
      console.error("[useUserGarageLevelSync] non-OK response", {
        status: res.status,
        preview: rawText.slice(0, 200),
      });
      return null;
    }

    if (!contentType.includes("application/json")) {
      console.error("[useUserGarageLevelSync] expected JSON, got:", {
        contentType,
        preview: rawText.slice(0, 200),
      });
      return null;
    }

    return progressToState(rawText);
  } catch (err) {
    console.error("[useUserGarageLevelSync] fetch error:", err);
    return null;
  }
}