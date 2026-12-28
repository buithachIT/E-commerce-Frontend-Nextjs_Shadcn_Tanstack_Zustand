import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { proxy } from "@/proxy";

const fetchMock = vi.fn<typeof fetch>();
const SIGNED_IN = "user_id=42; refresh_token=refresh-1";

function createRequest(cookie: string) {
  return new NextRequest("http://shop.test/cart", { headers: { cookie } });
}

function respond(body: unknown, status = 200) {
  fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));
}

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("BACKEND_API_URL", "http://backend.test/v1/api");
  vi.stubEnv("BACKEND_API_KEY", "test-api-key");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  fetchMock.mockReset();
});

describe("proxy", () => {
  test.each([
    ["the access token is still present", `${SIGNED_IN}; access_token=a`],
    ["the visitor is signed out", ""],
  ])("does not refresh when %s", async (_, cookie) => {
    const response = await proxy(createRequest(cookie));

    expect(fetchMock).not.toHaveBeenCalled();
    expect(response.cookies.getAll()).toEqual([]);
  });

  // refreshSession caches results by token, so each test below uses its own.
  test("sets the new cookies on the forwarded request and the response", async () => {
    respond({
      metadata: {
        userId: 42,
        tokens: { accessToken: "access-2", refreshToken: "refresh-2" },
      },
    });

    const response = await proxy(createRequest("user_id=42; refresh_token=ok"));

    const forwarded = response.headers.get("x-middleware-request-cookie");
    expect(forwarded).toContain("access_token=access-2");
    expect(forwarded).toContain("refresh_token=refresh-2");
    expect(response.cookies.get("access_token")).toMatchObject({
      value: "access-2",
      httpOnly: true,
    });
    expect(response.cookies.get("refresh_token")?.value).toBe("refresh-2");
    expect(response.cookies.get("user_id")?.value).toBe("42");
  });

  test("clears the cookies when the session is gone", async () => {
    respond({ message: "Not found keyStore" }, 404);

    const response = await proxy(
      createRequest("user_id=42; refresh_token=gone; theme=dark"),
    );

    expect(response.headers.get("x-middleware-request-cookie")).toBe("theme=dark");
    for (const name of ["user_id", "access_token", "refresh_token"]) {
      expect(response.cookies.get(name)?.value).toBe("");
    }
  });

  test("continues and keeps the cookies when the backend fails", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    respond({ message: "boom" }, 500);

    const response = await proxy(createRequest("user_id=42; refresh_token=fail"));

    expect(response.headers.get("x-middleware-next")).toBe("1");
    expect(response.cookies.getAll()).toEqual([]);
    expect(consoleError).toHaveBeenCalledOnce();
  });
});
