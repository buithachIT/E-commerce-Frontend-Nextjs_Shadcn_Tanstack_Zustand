import { afterEach, describe, expect, test, vi } from "vitest";

import { clearSession, getSession, setSession } from "@/lib/session";

const TWO_DAYS_IN_SECONDS = 172_800;
const SEVEN_DAYS_IN_SECONDS = 604_800;
const setCookieMock = vi.fn();
const deleteCookieMock = vi.fn();
let requestCookies: Record<string, string> = {};

vi.mock("next/headers", () => ({
  cookies: async () => ({
    set: setCookieMock,
    delete: deleteCookieMock,
    get: (name: string) =>
      name in requestCookies ? { name, value: requestCookies[name] } : undefined,
  }),
}));

const session = {
  userId: 42,
  accessToken: "access-1",
  refreshToken: "refresh-1",
};

afterEach(() => {
  vi.unstubAllEnvs();
  setCookieMock.mockReset();
  deleteCookieMock.mockReset();
  requestCookies = {};
});

describe("setSession", () => {
  test("stores each value in a protected cookie with its lifetime in seconds", async () => {
    await setSession(session);

    const options = { httpOnly: true, sameSite: "lax", path: "/" };
    expect(setCookieMock.mock.calls).toEqual([
      [
        "access_token",
        "access-1",
        expect.objectContaining({ ...options, maxAge: TWO_DAYS_IN_SECONDS }),
      ],
      [
        "refresh_token",
        "refresh-1",
        expect.objectContaining({ ...options, maxAge: SEVEN_DAYS_IN_SECONDS }),
      ],
      [
        "user_id",
        "42",
        expect.objectContaining({ ...options, maxAge: SEVEN_DAYS_IN_SECONDS }),
      ],
    ]);
  });

  test.each([
    ["production", true],
    ["development", false],
    ["test", false],
  ])("in %s sets secure to %s on every cookie", async (nodeEnv, secure) => {
    vi.stubEnv("NODE_ENV", nodeEnv);

    await setSession(session);

    expect(setCookieMock.mock.calls.map(([, , options]) => options.secure)).toEqual(
      [secure, secure, secure],
    );
  });
});

describe("getSession", () => {
  test("returns the user id and both tokens", async () => {
    requestCookies = {
      user_id: "42",
      access_token: "access-1",
      refresh_token: "refresh-1",
    };

    await expect(getSession()).resolves.toStrictEqual({
      userId: "42",
      accessToken: "access-1",
      refreshToken: "refresh-1",
    });
  });

  test("stays signed in with an undefined access token once it has expired", async () => {
    requestCookies = { user_id: "42", refresh_token: "refresh-1" };

    await expect(getSession()).resolves.toStrictEqual({
      userId: "42",
      accessToken: undefined,
      refreshToken: "refresh-1",
    });
  });

  test.each<[string, Record<string, string>]>([
    ["no cookies exist", {}],
    ["the user id is missing", { access_token: "a", refresh_token: "r" }],
    ["the refresh token is missing", { access_token: "a", user_id: "42" }],
    ["the user id is empty", { user_id: "", refresh_token: "r" }],
    ["the refresh token is empty", { user_id: "42", refresh_token: "" }],
  ])("returns null when %s", async (_, stored) => {
    requestCookies = stored;

    await expect(getSession()).resolves.toBeNull();
  });
});

describe("clearSession", () => {
  test("deletes all three session cookies", async () => {
    await clearSession();

    expect(deleteCookieMock.mock.calls.map(([name]) => name).sort()).toEqual([
      "access_token",
      "refresh_token",
      "user_id",
    ]);
  });
});
