import { unstable_rethrow } from "next/navigation";

import { HTTP_STATUS } from "@/constants/http-status";
import { GENERIC_ERROR_MESSAGE } from "@/lib/action-result";
import { HttpError } from "@/lib/http-error";

export function toErrorResponse(error: unknown) {
  unstable_rethrow(error);
  if (
    error instanceof HttpError &&
    error.status < HTTP_STATUS.INTERNAL_SERVER_ERROR
  ) {
    return Response.json({ message: error.message }, { status: error.status });
  }
  console.error("Request failed:", error);
  return Response.json(
    { message: GENERIC_ERROR_MESSAGE },
    { status: HTTP_STATUS.INTERNAL_SERVER_ERROR },
  );
}
