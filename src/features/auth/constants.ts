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

// The backend has no error code for this case, only the message.
export const BACKEND_EMAIL_NOT_VERIFIED_MESSAGE =
  "Please verify your email before logging in!";
export const BACKEND_EMAIL_TAKEN_MESSAGE = "Shop already registered!";
export const EMAIL_TAKEN_MESSAGE = "This email is already registered.";

// These match the backend validation.
export const PASSWORD_MIN_LENGTH = 6;
export const USER_NAME_MIN_LENGTH = 3;
export const USER_NAME_MAX_LENGTH = 50;

export const TOKEN_QUERY_PARAM = "token";
