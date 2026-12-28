import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

const BASE_URL = "http://backend.test/v1/api";
const REUSE_TIME = 30_000;
const fetchMock = vi.fn<typeof fetch>();
let refreshSession: typeof import("@/features/auth/api/refresh-session").refreshSession;

const refreshed = {
  userId: 42,
  accessToken: "access-2",
  refreshToken: "refresh-2",
};

function respond(body: unknown, status = 200) {
  fetchMock.mockImplementation(async () => new Response(JSON.stringify(body), { status }));
}

function respondWithTokens() {
  const { userId, ...tokens } = refreshed;
  respond({ metadata: { userId, tokens } });
}

beforeEach(async () => {
  vi.useFakeTimers();
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("BACKEND_API_URL", BASE_URL);
  vi.stubEnv("BACKEND_API_KEY", "test-api-key");
  vi.resetModules();
  ({ refreshSession } = await import("@/features/auth/api/refresh-session"));
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  fetchMock.mockReset();
});

describe("refreshSession", () => {
  test("exchanges the refresh token for a new session", async () => {
    respondWithTokens();

    await expect(refreshSession("42", "refresh-1")).resolves.toEqual(refreshed);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/shop/refresh-token`);
    expect(init!.method).toBe("POST");
    const headers = new Headers(init!.headers);
    expect(headers.get("x-client-id")).toBe("42");
    expect(headers.get("x-refresh-token")).toBe("refresh-1");
  });

  test("shares one request between concurrent and shortly later calls", async () => {
    respondWithTokens();

    const results = await Promise.all([
      refreshSession("42", "refresh-1"),
      refreshSession("42", "refresh-1"),
    ]);
    await vi.advanceTimersByTimeAsync(REUSE_TIME - 1);
    results.push(await refreshSession("42", "refresh-1"));

    expect(results).toEqual([refreshed, refreshed, refreshed]);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  test("requests again once the reuse window has passed", async () => {
    respondWithTokens();

    await refreshSession("42", "refresh-1");
    await vi.advanceTimersByTimeAsync(REUSE_TIME);
    await refreshSession("42", "refresh-1");

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  test("does not share a request between different tokens", async () => {
    respondWithTokens();

    await Promise.all([
      refreshSession("42", "refresh-1"),
      refreshSession("7", "refresh-other"),
    ]);

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  test("does not cache a failure", async () => {
    respond({ message: "boom" }, 500);
    await expect(refreshSession("42", "refresh-1")).rejects.toMatchObject({
      status: 500,
    });

    respondWithTokens();

    await expect(refreshSession("42", "refresh-1")).resolves.toEqual(refreshed);
  });

  test("returns null when the backend session is gone", async () => {
    respond({ message: "Not found keyStore" }, 404);

    await expect(refreshSession("42", "refresh-1")).resolves.toBeNull();
  });
});
