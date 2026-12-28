import { BACKEND_SESSION_NOT_FOUND_MESSAGE } from "@/constants/backend";
import { HTTP_STATUS } from "@/constants/http-status";
import { HttpError } from "@/lib/http-error";

export function isSessionGone(error: unknown) {
  if (!(error instanceof HttpError)) return false;
  // Missing products are 404 too, so the status is not enough.
  return (
    error.status === HTTP_STATUS.UNAUTHORIZED ||
    (error.status === HTTP_STATUS.NOT_FOUND &&
      error.message === BACKEND_SESSION_NOT_FOUND_MESSAGE)
  );
}

export async function nullIfSignedOut<T>(request: Promise<T>) {
  try {
    return await request;
  } catch (error) {
    if (isSessionGone(error)) return null;
    throw error;
  }
}

// For requests where null already means "not found".
export async function signedOutIfGone<T>(request: Promise<T>) {
  try {
    return await request;
  } catch (error) {
    if (isSessionGone(error)) return "signed-out" as const;
    throw error;
  }
}
