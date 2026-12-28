export const LOGIN_ERROR = {
  INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
  EMAIL_NOT_VERIFIED: "EMAIL_NOT_VERIFIED",
  UNKNOWN: "UNKNOWN",
} as const;

export const LOGIN_ERROR_MESSAGES = {
  [LOGIN_ERROR.INVALID_CREDENTIALS]: "Incorrect email or password.",
  [LOGIN_ERROR.EMAIL_NOT_VERIFIED]:
    "Please verify your email before signing in.",
  [LOGIN_ERROR.UNKNOWN]: "Something went wrong. Please try again.",
} as const;

/**
 * The backend returns 400 for both an unknown and an unverified account, so
 * the message is the only way to tell them apart.
 */
export const BACKEND_EMAIL_NOT_VERIFIED_MESSAGE =
  "Please verify your email before logging in!";
