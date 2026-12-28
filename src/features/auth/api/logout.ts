"use server";

import { BACKEND_HEADERS } from "@/constants/backend";
import { backend } from "@/lib/backend";
import { isSessionGone } from "@/lib/is-session-gone";
import { clearSession, getSession } from "@/lib/session";

export async function logout(): Promise<void> {
  const session = await getSession();

  if (session) {
    try {
      await backend("/shop/logout", {
        method: "POST",
        headers: {
          [BACKEND_HEADERS.CLIENT_ID]: session.userId,
          [BACKEND_HEADERS.REFRESH_TOKEN]: session.refreshToken,
        },
      });
    } catch (error) {
      if (!isSessionGone(error)) console.error("Sign-out failed:", error);
    }
  }

  await clearSession();
}
