import { MINUTE } from "@/constants/time";

/** Default TanStack Query behavior. A single query can override it. */
export const queryConfig = {
  staleTime: MINUTE,
  maxRetries: 3,
} as const;
