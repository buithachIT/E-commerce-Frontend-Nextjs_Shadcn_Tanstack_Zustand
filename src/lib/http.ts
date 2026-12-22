import { HttpError } from "@/lib/http-error";

export type HttpOptions = Omit<RequestInit, "body"> & {
  json?: unknown;
};

/**
 * Sends a request and returns the parsed JSON body.
 *
 * Throws `HttpError` for 4xx and 5xx responses. Network failures and aborted
 * requests keep the original error from `fetch`.
 */
export async function http<T>(
  url: string,
  { json, headers, ...init }: HttpOptions = {},
): Promise<T> {
  const requestHeaders = new Headers(headers);
  if (json !== undefined)
    requestHeaders.set("Content-Type", "application/json");

  const response = await fetch(url, {
    ...init,
    headers: requestHeaders,
    body: json === undefined ? undefined : JSON.stringify(json),
  });

  const text = await response.text();

  if (!response.ok) {
    throw new HttpError(
      response.status,
      getErrorMessage(text) ?? `Request failed with status ${response.status}`,
    );
  }

  // Some successful responses, such as 204, have no body.
  return (text ? JSON.parse(text) : undefined) as T;
}

function getErrorMessage(text: string): string | undefined {
  try {
    const body: unknown = JSON.parse(text);
    if (
      typeof body === "object" &&
      body !== null &&
      "message" in body &&
      typeof body.message === "string" &&
      body.message
    ) {
      return body.message;
    }
  } catch {
    // Not JSON, for example an HTML error page from a proxy.
  }
  return undefined;
}
