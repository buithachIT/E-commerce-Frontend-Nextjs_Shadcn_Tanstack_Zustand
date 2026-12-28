import {
  defaultShouldDehydrateQuery,
  environmentManager,
  QueryClient,
} from "@tanstack/react-query";

import { queryConfig } from "@/config/query";
import { HTTP_STATUS } from "@/constants/http-status";
import { HttpError } from "@/lib/http-error";

function shouldRetry(failureCount: number, error: Error) {
  if (environmentManager.isServer()) return false;
  if (
    error instanceof HttpError &&
    error.status < HTTP_STATUS.INTERNAL_SERVER_ERROR
  ) {
    return false;
  }
  return failureCount < queryConfig.maxRetries;
}

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: queryConfig.staleTime,
        retry: shouldRetry,
      },
      dehydrate: {
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",
        // Next.js needs the original error and redacts it itself.
        shouldRedactErrors: () => false,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

export function getQueryClient() {
  // A shared client on the server would leak data between users.
  if (environmentManager.isServer()) return makeQueryClient();

  browserQueryClient ??= makeQueryClient();
  return browserQueryClient;
}
