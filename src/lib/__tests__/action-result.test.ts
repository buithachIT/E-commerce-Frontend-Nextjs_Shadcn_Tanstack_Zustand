import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import {
  GENERIC_ERROR_MESSAGE,
  toActionResult,
  toDataResult,
} from "@/lib/action-result";
import { HttpError } from "@/lib/http-error";

const consoleError = vi.spyOn(console, "error");

beforeEach(() => {
  consoleError.mockImplementation(() => {});
});

afterEach(() => {
  consoleError.mockReset();
});

describe("toActionResult", () => {
  test("reports success without the response data", async () => {
    const request = Promise.resolve({ token: "secret" });

    await expect(toActionResult(request)).resolves.toStrictEqual({
      success: true,
    });
  });

  test.each([400, 404, 409])("shows the backend message of a %i", async (status) => {
    const request = Promise.reject(new HttpError(status, "Out of stock"));

    await expect(toActionResult(request)).resolves.toEqual({
      success: false,
      message: "Out of stock",
    });
  });

  test.each([
    new HttpError(403, "internal detail"),
    new HttpError(500, "relation does not exist"),
    new TypeError("fetch failed"),
  ])("hides and logs %s", async (error) => {
    await expect(toActionResult(Promise.reject(error))).resolves.toEqual({
      success: false,
      message: GENERIC_ERROR_MESSAGE,
    });
    expect(consoleError).toHaveBeenCalledExactlyOnceWith(expect.any(String), error);
  });

  test.each([
    new HttpError(401, "Invalid request"),
    new HttpError(404, "Not found keyStore"),
  ])("asks to sign in again on %s", async (error) => {
    await expect(toActionResult(Promise.reject(error))).resolves.toEqual({
      success: false,
      message: "Please sign in to continue.",
      isSignedOut: true,
    });
  });
});

describe("toDataResult", () => {
  test("returns the data", async () => {
    await expect(toDataResult(Promise.resolve({ total: 5 }))).resolves.toEqual({
      success: true,
      data: { total: 5 },
    });
  });
});
