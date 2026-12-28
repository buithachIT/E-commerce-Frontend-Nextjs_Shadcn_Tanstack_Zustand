import "server-only";

import { cookies } from "next/headers";

import { env } from "@/config/env";
import { sessionConfig } from "@/config/session";
import { SECOND } from "@/constants/time";

export const SESSION_COOKIES = {
  USER_ID: "user_id",
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
} as const;

export type Session = {
  userId: number;
  accessToken: string;
  refreshToken: string;
};

export function toSessionCookies({
  userId,
  accessToken,
  refreshToken,
}: Session) {
  const toCookie = (name: string, value: string, maxAge: number) => ({
    name,
    value,
    options: {
      httpOnly: true,
      secure: env.IS_PRODUCTION,
      sameSite: "lax",
      path: "/",
      maxAge: maxAge / SECOND,
    } as const,
  });

  const { accessTokenMaxAge, refreshTokenMaxAge } = sessionConfig;
  return [
    toCookie(SESSION_COOKIES.ACCESS_TOKEN, accessToken, accessTokenMaxAge),
    toCookie(SESSION_COOKIES.REFRESH_TOKEN, refreshToken, refreshTokenMaxAge),
    toCookie(SESSION_COOKIES.USER_ID, String(userId), refreshTokenMaxAge),
  ];
}

export async function setSession(session: Session) {
  const cookieStore = await cookies();
  for (const { name, value, options } of toSessionCookies(session)) {
    cookieStore.set(name, value, options);
  }
}

export async function getSession() {
  const cookieStore = await cookies();
  const userId = cookieStore.get(SESSION_COOKIES.USER_ID)?.value;
  const refreshToken = cookieStore.get(SESSION_COOKIES.REFRESH_TOKEN)?.value;
  const accessToken = cookieStore.get(SESSION_COOKIES.ACCESS_TOKEN)?.value;
  return userId && refreshToken
    ? { userId, accessToken, refreshToken }
    : null;
}

export async function clearSession() {
  const cookieStore = await cookies();
  for (const name of Object.values(SESSION_COOKIES)) cookieStore.delete(name);
}
