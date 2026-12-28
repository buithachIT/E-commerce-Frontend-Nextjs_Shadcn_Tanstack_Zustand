import { notFound } from "next/navigation";
import { afterEach, describe, expect, test, vi } from "vitest";

import { GENERIC_ERROR_MESSAGE } from "@/lib/action-result";
import { HttpError } from "@/lib/http-error";
import { toErrorResponse } from "@/lib/to-error-response";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("toErrorResponse", () => {
  test("keeps the status and message of a client error", async () => {
    const response = toErrorResponse(new HttpError(401, "Not signed in"));

    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toEqual({ message: "Not signed in" });
  });

  test.each([
    new HttpError(503, "database is down"),
    new TypeError("fetch failed"),
  ])("answers 500 without details for %s", async (error) => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = toErrorResponse(error);

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({
      message: GENERIC_ERROR_MESSAGE,
    });
    expect(consoleError).toHaveBeenCalledOnce();
  });

  test("rethrows Next.js control flow errors", () => {
    let signal: unknown;
    try {
      notFound();
    } catch (error) {
      signal = error;
    }

    expect(() => toErrorResponse(signal)).toThrow(signal as Error);
  });
});
