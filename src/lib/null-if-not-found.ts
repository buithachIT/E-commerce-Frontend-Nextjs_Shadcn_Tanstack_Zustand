import { HTTP_STATUS } from "@/constants/http-status";
import { HttpError } from "@/lib/http-error";
import { isSessionGone } from "@/lib/is-session-gone";

export async function nullIfNotFound<T>(request: Promise<T>) {
  try {
    return await request;
  } catch (error) {
    if (
      error instanceof HttpError &&
      error.status === HTTP_STATUS.NOT_FOUND &&
      !isSessionGone(error)
    ) {
      return null;
    }
    throw error;
  }
}
