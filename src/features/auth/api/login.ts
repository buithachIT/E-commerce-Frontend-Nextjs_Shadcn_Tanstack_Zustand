"use server";

import { HTTP_STATUS } from "@/constants/http-status";
import {
  BACKEND_EMAIL_NOT_VERIFIED_MESSAGE,
  LOGIN_ERROR,
} from "@/features/auth/constants";
import type {
  Credentials,
  LoginError,
  LoginResult,
  SignInResponse,
} from "@/features/auth/types";
import { backend } from "@/lib/backend";
import { HttpError } from "@/lib/http-error";
import { setSession } from "@/lib/session";

export async function login(credentials: Credentials): Promise<LoginResult> {
  // Anyone can call a Server Action directly, so check the input here too.
  const { email, password } = credentials ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return { success: false, error: LOGIN_ERROR.INVALID_CREDENTIALS };
  }

  try {
    const { account, tokens } = await backend<SignInResponse>("/shop/signin", {
      method: "POST",
      json: { email: email.trim(), password },
    });
    await setSession({ userId: account.id, ...tokens });
    return { success: true };
  } catch (error) {
    const loginError = toLoginError(error);
    if (loginError === LOGIN_ERROR.UNKNOWN) {
      console.error("Sign-in failed:", error);
    }
    return { success: false, error: loginError };
  }
}

function toLoginError(error: unknown): LoginError {
  if (!(error instanceof HttpError)) return LOGIN_ERROR.UNKNOWN;
  if (error.message === BACKEND_EMAIL_NOT_VERIFIED_MESSAGE) {
    return LOGIN_ERROR.EMAIL_NOT_VERIFIED;
  }
  // An unknown email is 400 and a wrong password is 401. Do not tell them apart
  // in the UI, which would reveal who has an account.
  if (
    error.status === HTTP_STATUS.BAD_REQUEST ||
    error.status === HTTP_STATUS.UNAUTHORIZED
  ) {
    return LOGIN_ERROR.INVALID_CREDENTIALS;
  }
  return LOGIN_ERROR.UNKNOWN;
}
