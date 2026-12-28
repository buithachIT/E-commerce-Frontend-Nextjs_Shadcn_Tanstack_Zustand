import { DAY, SECOND } from "@/constants/time";

// Must match the token lifetimes set by the backend.
export const sessionConfig = {
  accessTokenMaxAge: 2 * DAY,
  refreshTokenMaxAge: 7 * DAY,
  refreshReuseTime: 30 * SECOND,
} as const;
