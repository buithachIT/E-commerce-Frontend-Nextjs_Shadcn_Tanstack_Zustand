import { NextResponse, type NextRequest } from "next/server";

import { refreshSession } from "@/features/auth/api/refresh-session";
import { SESSION_COOKIES, toSessionCookies } from "@/lib/session";

export async function proxy(request: NextRequest) {
  const { cookies } = request;
  const userId = cookies.get(SESSION_COOKIES.USER_ID)?.value;
  const refreshToken = cookies.get(SESSION_COOKIES.REFRESH_TOKEN)?.value;
  if (!userId || !refreshToken || cookies.has(SESSION_COOKIES.ACCESS_TOKEN)) {
    return NextResponse.next();
  }

  try {
    const session = await refreshSession(userId, refreshToken);

    if (!session) {
      const names = Object.values(SESSION_COOKIES);
      names.forEach((name) => cookies.delete(name));
      const response = NextResponse.next({ request });
      names.forEach((name) => response.cookies.delete(name));
      return response;
    }

    const sessionCookies = toSessionCookies(session);
    sessionCookies.forEach(({ name, value }) => cookies.set(name, value));
    const response = NextResponse.next({ request });
    sessionCookies.forEach(({ name, value, options }) =>
      response.cookies.set(name, value, options),
    );
    return response;
  } catch (error) {
    console.error("Refreshing the session failed:", error);
    return NextResponse.next();
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\.(?:ico|svg|png)$).*)"],
};
