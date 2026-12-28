import { notFound } from "next/navigation";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { CategoryNav } from "@/features/categories/components/category-nav";

const fetchMock = vi.fn<typeof fetch>();
const connectionMock = vi.hoisted(() => vi.fn());

vi.mock("next/server", () => ({ connection: connectionMock }));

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
  connectionMock.mockReset();
});

describe("CategoryNav", () => {
  test("renders nothing and logs when the backend fails", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockResolvedValue(new Response("", { status: 500 }));

    await expect(CategoryNav()).resolves.toEqual([]);

    expect(log).toHaveBeenCalledOnce();
  });

  test("rethrows Next.js internal errors", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    connectionMock.mockImplementation(async () => notFound());

    await expect(CategoryNav()).rejects.toHaveProperty(
      "digest",
      expect.stringContaining("404"),
    );

    expect(log).not.toHaveBeenCalled();
  });
});
