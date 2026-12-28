import "server-only";

import { BACKEND_HEADERS } from "@/constants/backend";
import { HTTP_STATUS } from "@/constants/http-status";
import { backend } from "@/lib/backend";
import type { HttpOptions } from "@/lib/http";
import { HttpError } from "@/lib/http-error";
import { getSession } from "@/lib/session";

export async function authBackend<T>(
  path: `/${string}`,
  { headers, ...options }: HttpOptions = {},
): Promise<T> {
  const session = await getSession();
  if (!session?.accessToken) {
    throw new HttpError(HTTP_STATUS.UNAUTHORIZED, "Not signed in");
  }

  const requestHeaders = new Headers(headers);
  requestHeaders.set(BACKEND_HEADERS.CLIENT_ID, session.userId);
  requestHeaders.set(BACKEND_HEADERS.ACCESS_TOKEN, session.accessToken);
  return backend<T>(path, { ...options, headers: requestHeaders });
}
