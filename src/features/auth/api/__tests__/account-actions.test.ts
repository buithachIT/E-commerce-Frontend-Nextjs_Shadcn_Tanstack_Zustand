import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { register, resetPassword } from "@/features/auth/api/account-actions";

const fetchMock = vi.fn<typeof fetch>();
const deleteCookieMock = vi.fn();

vi.mock("next/headers", () => ({
  cookies: async () => ({ delete: deleteCookieMock }),
}));

const registration = {
  email: "a@shop.test",
  password: "secret1",
  userName: "alice",
};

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
  fetchMock.mockReset();
  deleteCookieMock.mockReset();
});

describe("register", () => {
  test("sends the user name in the backend's field", async () => {
    respond({ metadata: {} });

    await expect(register(registration)).resolves.toEqual({ success: true });

    expect(JSON.parse(fetchMock.mock.calls[0][1]!.body as string)).toEqual({
      email: "a@shop.test",
      password: "secret1",
      user_name: "alice",
    });
  });

  test("rewords the taken email message", async () => {
    respond({ message: "Shop already registered!" }, 400);

    await expect(register(registration)).resolves.toEqual({
      success: false,
      message: "This email is already registered.",
    });
  });
});

describe("resetPassword", () => {
  test("clears the session after a successful reset", async () => {
    respond({ metadata: {} });

    await expect(resetPassword("token", "secret2")).resolves.toEqual({
      success: true,
    });

    expect(deleteCookieMock).toHaveBeenCalledTimes(3);
  });

  test("keeps the session when the reset fails", async () => {
    respond({ message: "Invalid token" }, 400);

    await expect(resetPassword("token", "secret2")).resolves.toEqual({
      success: false,
      message: "Invalid token",
    });
    expect(deleteCookieMock).not.toHaveBeenCalled();
  });
});
