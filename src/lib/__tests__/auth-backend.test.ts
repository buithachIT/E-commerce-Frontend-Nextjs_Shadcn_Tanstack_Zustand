import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { authBackend } from "@/lib/auth-backend";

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
  fetchMock.mockReset();
});

describe("authBackend", () => {
  test("sends the session and API key headers, keeping the caller's headers", async () => {
    fetchMock.mockResolvedValue(new Response('{"metadata":["item"]}'));

    await expect(
      authBackend("/cart", { headers: { "x-extra": "1" } }),
    ).resolves.toEqual(["item"]);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/cart`);
    expect(Object.fromEntries(new Headers(init!.headers))).toEqual({
      authorization: "access-1",
      "x-api-key": "test-api-key",
      "x-client-id": "42",
      "x-extra": "1",
    });
  });

  test.each([
    ["there is no session", {}],
    ["the access token has expired", { user_id: "42", refresh_token: "r" }],
  ])("throws 401 without a request when %s", async (_, cookies) => {
    requestCookies = cookies;

    await expect(authBackend("/cart")).rejects.toMatchObject({
      name: "HttpError",
      status: 401,
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
