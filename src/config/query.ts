import { MINUTE } from "@/constants/time";

export const queryConfig = {
  staleTime: MINUTE,
  maxRetries: 3,
} as const;
