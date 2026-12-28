import "server-only";

import { unstable_rethrow } from "next/navigation";

import type { CurrentAccount, ProfileResponse } from "@/features/auth/types";
import { authBackend } from "@/lib/auth-backend";
import { isSessionGone } from "@/lib/is-session-gone";
import { getSession } from "@/lib/session";

export async function getCurrentAccount(): Promise<CurrentAccount | null> {
  const session = await getSession();
  if (!session) return null;

  if (!session.accessToken) return { profile: null };

  try {
    const { user_name, avatar_url } = await authBackend<ProfileResponse>("/shop/me");
    return { profile: { userName: user_name, avatarUrl: avatar_url } };
  } catch (error) {
    // Next.js cancels this request while prerendering.
    unstable_rethrow(error);
    if (isSessionGone(error)) return null;
    console.error("Loading the profile failed:", error);
    return { profile: null };
  }
}
