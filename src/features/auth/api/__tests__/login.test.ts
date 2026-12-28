import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { login } from "@/features/auth/api/login";
import type { Credentials } from "@/features/auth/types";

const BASE_URL = "http://backend.test/v1/api";
const fetchMock = vi.fn<typeof fetch>();
const setCookieMock = vi.fn();

vi.mock("next/headers", () => ({
  cookies: async () => ({ set: setCookieMock }),
}));

const credentials = { email: "user@example.com", password: "secret123" };

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("BACKEND_API_URL", BASE_URL);
  vi.stubEnv("BACKEND_API_KEY", "test-api-key");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  fetchMock.mockReset();
  setCookieMock.mockReset();
});

function respond(body: unknown, status = 200) {
  fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));
}

function respondWithSession() {
  respond({
    message: "OK",
    statusCode: 200,
    metadata: {
      account: { id: 42 },
      tokens: { accessToken: "access-1", refreshToken: "refresh-1" },
    },
  });
}

function silenceConsoleError() {
  return vi.spyOn(console, "error").mockImplementation(() => {});
}

describe("successful sign-in", () => {
  test("sends the trimmed email and the unmodified password", async () => {
    respondWithSession();

    await login({ email: "  user@example.com ", password: " pass word " });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/shop/signin`);
    expect(init!.method).toBe("POST");
    expect(JSON.parse(init!.body as string)).toEqual({
      email: "user@example.com",
      password: " pass word ",
    });
  });

  test("stores the returned session and reports success", async () => {
    respondWithSession();

    await expect(login(credentials)).resolves.toEqual({ success: true });

    expect(
      setCookieMock.mock.calls.map(([name, value]) => [name, value]),
    ).toEqual([
      ["access_token", "access-1"],
      ["refresh_token", "refresh-1"],
      ["user_id", "42"],
    ]);
  });
});

describe("failed sign-in", () => {
  test.each([
    [400, "Shop not registered!", "INVALID_CREDENTIALS"],
    [401, "Authentication error!", "INVALID_CREDENTIALS"],
    [400, "Please verify your email before logging in!", "EMAIL_NOT_VERIFIED"],
  ])(
    "maps a %i %j response to %s without storing a session",
    async (status, message, expected) => {
      const consoleError = silenceConsoleError();
      respond({ status: "error", code: status, message }, status);

      await expect(login(credentials)).resolves.toEqual({
        success: false,
        error: expected,
      });
      expect(setCookieMock).not.toHaveBeenCalled();
      expect(consoleError).not.toHaveBeenCalled();
    },
  );

  test.each([
    [403, "Forbidden Error!"],
    [500, "Internal Server Error"],
  ])(
    "reports and logs an unknown error for a %i response",
    async (status, message) => {
      const consoleError = silenceConsoleError();
      respond({ message }, status);

      await expect(login(credentials)).resolves.toEqual({
        success: false,
        error: "UNKNOWN",
      });
      expect(setCookieMock).not.toHaveBeenCalled();
      expect(consoleError).toHaveBeenCalledOnce();
    },
  );

  test("reports and logs an unknown error when the network fails", async () => {
    const consoleError = silenceConsoleError();
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));

    await expect(login(credentials)).resolves.toEqual({
      success: false,
      error: "UNKNOWN",
    });
    expect(setCookieMock).not.toHaveBeenCalled();
    expect(consoleError).toHaveBeenCalledOnce();
  });
});

describe("invalid input", () => {
  test.each<[string, unknown]>([
    ["no credentials", undefined],
    ["null credentials", null],
    ["a missing email", { password: "secret123" }],
    ["a missing password", { email: "user@example.com" }],
    ["a blank email", { email: "   ", password: "secret123" }],
    ["an empty password", { email: "user@example.com", password: "" }],
    ["a non-string email", { email: 1, password: "secret123" }],
    ["a non-string password", { email: "user@example.com", password: 123456 }],
  ])("rejects %s without sending a request", async (_, input) => {
    await expect(login(input as Credentials)).resolves.toEqual({
      success: false,
      error: "INVALID_CREDENTIALS",
    });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(setCookieMock).not.toHaveBeenCalled();
  });
});
