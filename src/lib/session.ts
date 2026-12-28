import "server-only";

import { cookies } from "next/headers";

import { env } from "@/config/env";
import { sessionConfig } from "@/config/session";
import { SECOND } from "@/constants/time";

const SESSION_COOKIES = {
  USER_ID: "user_id",
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
} as const;

type Session = {
  userId: number;
  accessToken: string;
  refreshToken: string;
};

/** Saves the session. Call it only from a Server Action or Route Handler. */
export async function setSession({
  userId,
  accessToken,
  refreshToken,
}: Session) {
  const cookieStore = await cookies();
  const setCookie = (name: string, value: string, maxAge: number) =>
    cookieStore.set(name, value, {
      httpOnly: true,
      secure: env.IS_PRODUCTION,
      sameSite: "lax",
      path: "/",
      maxAge: maxAge / SECOND,
    });

  const { accessTokenMaxAge, refreshTokenMaxAge } = sessionConfig;
  setCookie(SESSION_COOKIES.ACCESS_TOKEN, accessToken, accessTokenMaxAge);
  setCookie(SESSION_COOKIES.REFRESH_TOKEN, refreshToken, refreshTokenMaxAge);
  // The user id is needed to refresh, so it lives as long as the refresh token.
  setCookie(SESSION_COOKIES.USER_ID, String(userId), refreshTokenMaxAge);
}

/** Returns the values needed to identify the user, or `null` if signed out. */
export async function getSession() {
  const cookieStore = await cookies();
  const userId = cookieStore.get(SESSION_COOKIES.USER_ID)?.value;
  const refreshToken = cookieStore.get(SESSION_COOKIES.REFRESH_TOKEN)?.value;
  return userId && refreshToken ? { userId, refreshToken } : null;
}

/** Clears the session. Call it only from a Server Action or Route Handler. */
export async function clearSession() {
  const cookieStore = await cookies();
  for (const name of Object.values(SESSION_COOKIES)) cookieStore.delete(name);
}
