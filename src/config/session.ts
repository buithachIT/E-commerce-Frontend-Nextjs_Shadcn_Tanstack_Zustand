import { DAY } from "@/constants/time";

/** Cookie lifetimes. They match the token lifetimes set by the backend. */
export const sessionConfig = {
  accessTokenMaxAge: 2 * DAY,
  refreshTokenMaxAge: 7 * DAY,
} as const;
