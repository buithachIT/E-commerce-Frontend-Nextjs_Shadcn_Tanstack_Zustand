import type { NextRequest } from "next/server";

import type { UserNameAvailability } from "@/features/auth/types";
import { backend } from "@/lib/backend";
import { toErrorResponse } from "@/lib/to-error-response";

export async function GET(request: NextRequest) {
  const userName = request.nextUrl.searchParams.get("user_name") ?? "";
  try {
    return Response.json(
      await backend<UserNameAvailability>(
        `/shop/check-user-name?${new URLSearchParams({ user_name: userName })}`,
      ),
    );
  } catch (error) {
    return toErrorResponse(error);
  }
}
