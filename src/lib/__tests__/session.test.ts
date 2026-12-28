import { afterEach, describe, expect, test, vi } from "vitest";

import { setSession } from "@/lib/session";

const TWO_DAYS_IN_SECONDS = 172_800;
const SEVEN_DAYS_IN_SECONDS = 604_800;
const setCookieMock = vi.fn();

vi.mock("next/headers", () => ({
  cookies: async () => ({ set: setCookieMock }),
}));

const session = {
  userId: 42,
  accessToken: "access-1",
  refreshToken: "refresh-1",
};

afterEach(() => {
  vi.unstubAllEnvs();
  setCookieMock.mockReset();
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
