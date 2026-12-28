import "server-only";

import { sessionConfig } from "@/config/session";
import { BACKEND_HEADERS } from "@/constants/backend";
import type { SignInResponse } from "@/features/auth/types";
import { backend } from "@/lib/backend";
import { nullIfSignedOut } from "@/lib/is-session-gone";
import type { Session } from "@/lib/session";

type RefreshResponse = Pick<SignInResponse, "tokens"> & { userId: number };

const refreshes = new Map<string, Promise<Session | null>>();

// The backend ends the session when a refresh token is used twice, so requests
// that arrive together must share one refresh.
export function refreshSession(userId: string, refreshToken: string) {
  const current = refreshes.get(refreshToken);
  if (current) return current;

  const refresh = nullIfSignedOut(requestRefresh(userId, refreshToken));
  refreshes.set(refreshToken, refresh);
  const forget = () => refreshes.delete(refreshToken);
  refresh.then(
    () => setTimeout(forget, sessionConfig.refreshReuseTime).unref(),
    forget,
  );
  return refresh;
}

async function requestRefresh(
  userId: string,
  refreshToken: string,
): Promise<Session> {
  const response = await backend<RefreshResponse>("/shop/refresh-token", {
    method: "POST",
    headers: {
      [BACKEND_HEADERS.CLIENT_ID]: userId,
      [BACKEND_HEADERS.REFRESH_TOKEN]: refreshToken,
    },
  });
  return { userId: response.userId, ...response.tokens };
}
