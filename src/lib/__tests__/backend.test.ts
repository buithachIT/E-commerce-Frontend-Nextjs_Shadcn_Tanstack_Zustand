import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { backend } from "@/lib/backend";
import { HttpError } from "@/lib/http-error";

const BASE_URL = "http://backend.test/v1/api";
const API_KEY = "test-api-key";
const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("BACKEND_API_URL", BASE_URL);
  vi.stubEnv("BACKEND_API_KEY", API_KEY);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  fetchMock.mockReset();
});

function respond(body: unknown, status = 200) {
  fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));
}

function respondWithMetadata(metadata: unknown) {
  respond({ message: "OK", statusCode: 200, metadata });
}

function sentRequest() {
  const [url, init] = fetchMock.mock.calls[0];
  return { url, init: init!, headers: new Headers(init!.headers) };
}

describe("successful responses", () => {
  test("returns only the metadata", async () => {
    respondWithMetadata([{ id: "p1" }]);

    await expect(backend("/product/find-all")).resolves.toEqual([{ id: "p1" }]);
  });
});

describe("request", () => {
  test("sends the request to the backend URL with the API key", async () => {
    respondWithMetadata(null);

    await backend("/product/find-all?page=2");

    const { url, headers } = sentRequest();
    expect(url).toBe(`${BASE_URL}/product/find-all?page=2`);
    expect(headers.get("x-api-key")).toBe(API_KEY);
  });

  test("does not let the caller override the API key", async () => {
    respondWithMetadata(null);

    await backend("/product", { headers: { "X-API-Key": "caller-key" } });

    expect(sentRequest().headers.get("x-api-key")).toBe(API_KEY);
  });

  test("passes caller headers and options through", async () => {
    respondWithMetadata(null);

    await backend("/cart", {
      method: "POST",
      headers: new Headers({ "x-client-id": "shop-1" }),
      json: { quantity: 2 },
    });

    const { init, headers } = sentRequest();
    expect(init.method).toBe("POST");
    expect(init.body).toBe('{"quantity":2}');
    expect(headers.get("x-client-id")).toBe("shop-1");
    expect(headers.get("x-api-key")).toBe(API_KEY);
  });
});

describe("errors", () => {
  test("passes a backend error to the caller with its status and message", async () => {
    respond({ status: "error", code: 404, message: "Not found keyStore" }, 404);

    const error = await backend("/shop/logout").catch(
      (reason: unknown) => reason,
    );

    expect(error).toBeInstanceOf(HttpError);
    expect(error).toMatchObject({
      status: 404,
      message: "Not found keyStore",
    });
  });

  test.each([
    ["BACKEND_API_URL", undefined],
    ["BACKEND_API_URL", ""],
    ["BACKEND_API_KEY", undefined],
    ["BACKEND_API_KEY", ""],
  ])(
    "throws before sending a request when %s is %j",
    async (name, value) => {
      vi.stubEnv(name, value);

      await expect(backend("/product")).rejects.toThrow(
        `Missing environment variable ${name}`,
      );
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );
});
