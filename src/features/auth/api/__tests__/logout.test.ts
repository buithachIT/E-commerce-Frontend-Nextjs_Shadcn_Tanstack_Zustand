import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { logout } from "@/features/auth/api/logout";

const BASE_URL = "http://backend.test/v1/api";
const fetchMock = vi.fn<typeof fetch>();
const deleteCookieMock = vi.fn();
let requestCookies: Record<string, string> = {};

vi.mock("next/headers", () => ({
  cookies: async () => ({
    delete: deleteCookieMock,
    get: (name: string) =>
      name in requestCookies ? { name, value: requestCookies[name] } : undefined,
  }),
}));

beforeEach(() => {
  requestCookies = {
    user_id: "42",
    access_token: "access-1",
    refresh_token: "refresh-1",
  };
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("BACKEND_API_URL", BASE_URL);
  vi.stubEnv("BACKEND_API_KEY", "test-api-key");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  fetchMock.mockReset();
  deleteCookieMock.mockReset();
});

function respond(body: unknown, status = 200) {
  fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));
}

function silenceConsoleError() {
  return vi.spyOn(console, "error").mockImplementation(() => {});
}

function expectCookiesCleared() {
  expect(deleteCookieMock.mock.calls.map(([name]) => name).sort()).toEqual([
    "access_token",
    "refresh_token",
    "user_id",
  ]);
}

describe("sign-out with a session", () => {
  test("ends the backend session with the user id and refresh token, then clears the cookies", async () => {
    const consoleError = silenceConsoleError();
    respond({ message: "OK", statusCode: 200, metadata: {} });

    await logout();

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/shop/logout`);
    expect(init!.method).toBe("POST");
    const headers = new Headers(init!.headers);
    expect(headers.get("x-client-id")).toBe("42");
    expect(headers.get("x-refresh-token")).toBe("refresh-1");
    expect(headers.get("x-api-key")).toBe("test-api-key");
    expectCookiesCleared();
    expect(consoleError).not.toHaveBeenCalled();
  });

  test.each([
    [401, "Invalid request"],
    [404, "Not found keyStore"],
  ])(
    "clears the cookies without logging on a %i response",
    async (status, message) => {
      const consoleError = silenceConsoleError();
      respond({ status: "error", code: status, message }, status);

      await expect(logout()).resolves.toBeUndefined();

      expectCookiesCleared();
      expect(consoleError).not.toHaveBeenCalled();
    },
  );

  test("clears the cookies and logs a 500 response", async () => {
    const consoleError = silenceConsoleError();
    respond({ message: "Internal Server Error" }, 500);

    await expect(logout()).resolves.toBeUndefined();

    expectCookiesCleared();
    expect(consoleError).toHaveBeenCalledOnce();
  });

  test("clears the cookies and logs a network failure", async () => {
    const consoleError = silenceConsoleError();
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));

    await expect(logout()).resolves.toBeUndefined();

    expectCookiesCleared();
    expect(consoleError).toHaveBeenCalledOnce();
  });
});

describe("sign-out without a session", () => {
  test("sends no request but still clears the cookies", async () => {
    requestCookies = { access_token: "access-1" };

    await logout();

    expect(fetchMock).not.toHaveBeenCalled();
    expectCookiesCleared();
  });
});
