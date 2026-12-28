"use server";

import {
  BACKEND_EMAIL_TAKEN_MESSAGE,
  EMAIL_TAKEN_MESSAGE,
} from "@/features/auth/constants";
import type { Registration } from "@/features/auth/types";
import { toActionResult, type ActionResult } from "@/lib/action-result";
import { backend } from "@/lib/backend";
import { clearSession } from "@/lib/session";

export async function register({
  email,
  password,
  userName,
}: Registration): Promise<ActionResult> {
  const result = await toActionResult(
    backend("/shop/signup", {
      method: "POST",
      json: { email, password, user_name: userName },
    }),
  );
  if (!result.success && result.message === BACKEND_EMAIL_TAKEN_MESSAGE) {
    return { success: false, message: EMAIL_TAKEN_MESSAGE };
  }
  return result;
}

export async function verifyEmail(token: string): Promise<ActionResult> {
  return toActionResult(
    backend("/shop/verify-email", { method: "POST", json: { token } }),
  );
}

export async function resendVerification(email: string): Promise<ActionResult> {
  return toActionResult(
    backend("/shop/resend-verification", { method: "POST", json: { email } }),
  );
}

export async function forgotPassword(email: string): Promise<ActionResult> {
  return toActionResult(
    backend("/shop/forgot-password", { method: "POST", json: { email } }),
  );
}

export async function resetPassword(
  token: string,
  newPassword: string,
): Promise<ActionResult> {
  const result = await toActionResult(
    backend("/shop/reset-password", {
      method: "POST",
      json: { token, newPassword },
    }),
  );
  if (result.success) await clearSession();
  return result;
}
