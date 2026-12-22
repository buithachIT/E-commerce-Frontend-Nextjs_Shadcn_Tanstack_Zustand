import "server-only";

import { env } from "@/config/env";
import { BACKEND_HEADERS } from "@/constants/backend";
import { http, type HttpOptions } from "@/lib/http";

type BackendResponse<T> = {
  message: string;
  statusCode: number;
  metadata: T;
};

/**
 * Calls the backend API and returns the `metadata` of its response.
 *
 * Runs only on the server because it sends the API key. `path` is relative to
 * `BACKEND_API_URL` and starts with a slash: `/product/find-all`.
 */
export async function backend<T>(
  path: `/${string}`,
  { headers, ...options }: HttpOptions = {},
): Promise<T> {
  const requestHeaders = new Headers(headers);
  requestHeaders.set(BACKEND_HEADERS.API_KEY, env.BACKEND_API_KEY);

  const { metadata } = await http<BackendResponse<T>>(
    `${env.BACKEND_API_URL}${path}`,
    { ...options, headers: requestHeaders },
  );
  return metadata;
}
