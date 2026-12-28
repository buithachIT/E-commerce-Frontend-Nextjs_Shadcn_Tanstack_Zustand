"use server";

import { BACKEND_HEADERS } from "@/constants/backend";
import { HTTP_STATUS } from "@/constants/http-status";
import { backend } from "@/lib/backend";
import { HttpError } from "@/lib/http-error";
import { clearSession, getSession } from "@/lib/session";

/** Ends the session in the backend and always clears the cookies. */
export async function logout(): Promise<void> {
  const session = await getSession();

  if (session) {
    try {
      // The refresh token also authenticates this request, and it outlives the
      // access token.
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

/** The backend session has already expired or been replaced. */
function isSessionGone(error: unknown) {
  return (
    error instanceof HttpError &&
    (error.status === HTTP_STATUS.UNAUTHORIZED ||
      error.status === HTTP_STATUS.NOT_FOUND)
  );
}
