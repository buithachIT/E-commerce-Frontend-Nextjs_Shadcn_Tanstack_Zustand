import { HttpError } from "@/lib/http-error";

export type HttpOptions = Omit<RequestInit, "body"> & {
  json?: unknown;
};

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
    // Not JSON
  }
  return undefined;
}
