import { describe, expect, test } from "vitest";

import { HttpError } from "@/lib/http-error";
import {
  isSessionGone,
  nullIfSignedOut,
  signedOutIfGone,
} from "@/lib/is-session-gone";

describe("isSessionGone", () => {
  test.each([
    [new HttpError(401, "Invalid request"), true],
    [new HttpError(404, "Not found keyStore"), true],
    [new HttpError(404, "Product not found"), false],
    [new HttpError(500, "Not found keyStore"), false],
    [new TypeError("fetch failed"), false],
  ])("classifies %s as session gone: %s", (error, expected) => {
    expect(isSessionGone(error)).toBe(expected);
  });
});

describe("nullIfSignedOut", () => {
  test("returns the result of a successful request", async () => {
    await expect(nullIfSignedOut(Promise.resolve("data"))).resolves.toBe("data");
  });

  test("returns null when the session is gone", async () => {
    const request = Promise.reject(new HttpError(401, "Invalid request"));

    await expect(nullIfSignedOut(request)).resolves.toBeNull();
  });

  test("rethrows other errors", async () => {
    const error = new HttpError(500, "boom");

    await expect(nullIfSignedOut(Promise.reject(error))).rejects.toBe(error);
  });
});

describe("signedOutIfGone", () => {
  test("keeps a null result apart from being signed out", async () => {
    await expect(signedOutIfGone(Promise.resolve(null))).resolves.toBeNull();
  });

  test("returns signed-out when the session is gone", async () => {
    const request = Promise.reject(new HttpError(401, "Invalid request"));

    await expect(signedOutIfGone(request)).resolves.toBe("signed-out");
  });

  test("rethrows other errors", async () => {
    const error = new HttpError(500, "boom");

    await expect(signedOutIfGone(Promise.reject(error))).rejects.toBe(error);
  });
});
