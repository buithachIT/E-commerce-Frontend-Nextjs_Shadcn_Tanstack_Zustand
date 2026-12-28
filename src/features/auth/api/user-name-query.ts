import { queryOptions } from "@tanstack/react-query";

import type { UserNameAvailability } from "@/features/auth/types";
import { http } from "@/lib/http";

export function userNameQuery(userName: string) {
  return queryOptions({
    queryKey: ["user-name", userName],
    queryFn: ({ signal }) =>
      http<UserNameAvailability>(
        `/api/check-user-name?${new URLSearchParams({ user_name: userName })}`,
        { signal },
      ),
    enabled: userName !== "",
  });
}
