import {
  defaultShouldDehydrateQuery,
  environmentManager,
  QueryClient,
} from "@tanstack/react-query";

import { queryConfig } from "@/config/query";
import { HTTP_STATUS } from "@/constants/http-status";
import { HttpError } from "@/lib/http-error";

function shouldRetry(failureCount: number, error: Error) {
  // Match the TanStack Query default: retrying on the server delays the page.
  if (environmentManager.isServer()) return false;
  // Sending the same request again does not fix a 4xx response.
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
        // Keep server-provided data fresh so the client does not refetch it
        // right after hydration.
        staleTime: queryConfig.staleTime,
        retry: shouldRetry,
      },
      dehydrate: {
        // Include pending queries so prefetches can stream without `await`.
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",
        // Next.js uses server errors to detect dynamic rendering and redacts
        // them itself.
        shouldRedactErrors: () => false,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

export function getQueryClient() {
  // Server: always create a new client so users never share cached data.
  if (environmentManager.isServer()) return makeQueryClient();

  // Browser: reuse one client so the cache survives if React suspends during
  // the initial render.
  browserQueryClient ??= makeQueryClient();
  return browserQueryClient;
}
