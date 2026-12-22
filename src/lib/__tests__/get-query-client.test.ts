import { environmentManager, type QueryClient } from "@tanstack/react-query";
import { afterEach, describe, expect, test, vi } from "vitest";

import { getQueryClient } from "@/lib/get-query-client";
import { HttpError } from "@/lib/http-error";

const isServerByDefault = environmentManager.isServer();
const clients = new Set<QueryClient>();

function setEnvironment(environment: "server" | "browser") {
  environmentManager.setIsServer(() => environment === "server");
}

function createClient() {
  const client = getQueryClient();
  clients.add(client);
  return client;
}

// Runs a failing query and returns how many times it was tried.
async function countAttempts(error: Error) {
  const queryFn = vi.fn().mockRejectedValue(error);

  await expect(
    createClient().fetchQuery({
      queryKey: ["items"],
      queryFn,
      retryDelay: 0,
    }),
  ).rejects.toBe(error);

  return queryFn.mock.calls.length;
}

afterEach(() => {
  // Pending gcTime timers can keep the process alive.
  clients.forEach((client) => client.clear());
  clients.clear();
  environmentManager.setIsServer(() => isServerByDefault);
});

describe("retries in the browser", () => {
  test.each([400, 401, 404, 408, 429, 499])(
    "does not retry a %i response",
    async (status) => {
      setEnvironment("browser");

      await expect(
        countAttempts(new HttpError(status, "Client error")),
      ).resolves.toBe(1);
    },
  );

  test.each([
    ["a 500 response", new HttpError(500, "Server error")],
    ["a network error", new Error("fetch failed")],
  ])("tries %s four times in total", async (_name, error) => {
    setEnvironment("browser");

    await expect(countAttempts(error)).resolves.toBe(4);
  });
});

describe("retries on the server", () => {
  test.each([
    ["a 500 response", new HttpError(500, "Server error")],
    ["a network error", new Error("fetch failed")],
  ])("does not retry %s", async (_name, error) => {
    setEnvironment("server");

    await expect(countAttempts(error)).resolves.toBe(1);
  });
});

describe("client instances", () => {
  test("returns a new client for each call on the server", () => {
    setEnvironment("server");

    expect(createClient()).not.toBe(createClient());
  });

  test("returns the same client in the browser", () => {
    setEnvironment("browser");

    expect(createClient()).toBe(createClient());
  });
});
