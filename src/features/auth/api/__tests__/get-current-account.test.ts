import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { getCurrentAccount } from "@/features/auth/api/get-current-account";

const BASE_URL = "http://backend.test/v1/api";
const fetchMock = vi.fn<typeof fetch>();
let requestCookies: Record<string, string> = {};

vi.mock("next/headers", () => ({
  cookies: async () => ({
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
});

function respond(body: unknown, status = 200) {
  fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));
}

function respondWithProfile(avatarUrl: string | null) {
  respond({
    message: "OK",
    statusCode: 200,
    metadata: {
      id: 42,
      email: "user@example.com",
      user_name: "Jane Doe",
      avatar_url: avatarUrl,
    },
  });
}

function silenceConsoleError() {
  return vi.spyOn(console, "error").mockImplementation(() => {});
}

describe("signed out", () => {
  test.each<[string, Record<string, string>]>([
    ["there are no cookies", {}],
    ["the refresh token is missing", { user_id: "42", access_token: "a" }],
    ["the user id is missing", { refresh_token: "r", access_token: "a" }],
  ])("returns null without calling the backend when %s", async (_, stored) => {
    requestCookies = stored;

    await expect(getCurrentAccount()).resolves.toBeNull();

    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("signed in without an access token", () => {
  test("returns an account with no profile without calling the backend", async () => {
    requestCookies = { user_id: "42", refresh_token: "refresh-1" };

    await expect(getCurrentAccount()).resolves.toStrictEqual({ profile: null });

    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("signed in with an access token", () => {
  test("requests the profile with the user id and the bare access token only", async () => {
    respondWithProfile(null);

    await getCurrentAccount();

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/shop/me`);
    expect(init!.method ?? "GET").toBe("GET");
    const headers = new Headers(init!.headers);
    expect(headers.get("x-client-id")).toBe("42");
    expect(headers.get("authorization")).toBe("access-1");
    expect(headers.get("x-api-key")).toBe("test-api-key");
    expect(headers.has("x-refresh-token")).toBe(false);
  });

  test.each([["https://cdn.test/jane.png"], [null]])(
    "returns only the user name and avatar URL (%s)",
    async (avatarUrl) => {
      respondWithProfile(avatarUrl);

      await expect(getCurrentAccount()).resolves.toStrictEqual({
        profile: { userName: "Jane Doe", avatarUrl },
      });
    },
  );

  test.each([
    [401, "Token expired!"],
    [404, "Not found keyStore"],
  ])(
    "returns null without logging on a %i response",
    async (status, message) => {
      const consoleError = silenceConsoleError();
      respond({ status: "error", code: status, message }, status);

      await expect(getCurrentAccount()).resolves.toBeNull();

      expect(consoleError).not.toHaveBeenCalled();
    },
  );

  test.each([400, 403, 500, 503])(
    "keeps the user signed in and logs a %i response",
    async (status) => {
      const consoleError = silenceConsoleError();
      respond({ message: "Request failed" }, status);

      await expect(getCurrentAccount()).resolves.toStrictEqual({
        profile: null,
      });

      expect(consoleError).toHaveBeenCalledOnce();
    },
  );

  test("keeps the user signed in and logs a network failure", async () => {
    const consoleError = silenceConsoleError();
    const failure = new TypeError("fetch failed");
    fetchMock.mockRejectedValue(failure);

    await expect(getCurrentAccount()).resolves.toStrictEqual({ profile: null });

    expect(consoleError).toHaveBeenCalledExactlyOnceWith(
      expect.any(String),
      failure,
    );
  });

  test("keeps the user signed in and logs a response that is not JSON", async () => {
    const consoleError = silenceConsoleError();
    fetchMock.mockResolvedValue(new Response("<html></html>", { status: 200 }));

    await expect(getCurrentAccount()).resolves.toStrictEqual({ profile: null });

    expect(consoleError).toHaveBeenCalledOnce();
  });
});

test("passes on the error Next.js uses to cancel a request while prerendering", async () => {
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  const cancelled = Object.assign(new Error("cancelled"), {
    digest: "HANGING_PROMISE_REJECTION",
  });
  fetchMock.mockRejectedValue(cancelled);

  await expect(getCurrentAccount()).rejects.toBe(cancelled);
  expect(consoleError).not.toHaveBeenCalled();
});
