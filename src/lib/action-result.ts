import { HTTP_STATUS } from "@/constants/http-status";
import { HttpError } from "@/lib/http-error";
import { isSessionGone } from "@/lib/is-session-gone";

export const GENERIC_ERROR_MESSAGE = "Something went wrong. Please try again.";

const USER_ERROR_STATUSES: readonly number[] = [
  HTTP_STATUS.BAD_REQUEST,
  HTTP_STATUS.NOT_FOUND,
  HTTP_STATUS.CONFLICT,
];

export type ActionResult =
  | { success: true }
  | { success: false; message: string; isSignedOut?: boolean };

export async function toActionResult(
  request: Promise<unknown>,
): Promise<ActionResult> {
  try {
    await request;
    return { success: true };
  } catch (error) {
    if (isSessionGone(error)) {
      return {
        success: false,
        message: "Please sign in to continue.",
        isSignedOut: true,
      };
    }
    // Other statuses can carry internal details, such as database errors.
    if (error instanceof HttpError && USER_ERROR_STATUSES.includes(error.status)) {
      return { success: false, message: error.message };
    }
    console.error("Action failed:", error);
    return { success: false, message: GENERIC_ERROR_MESSAGE };
  }
}
