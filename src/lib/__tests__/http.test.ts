import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { http } from "@/lib/http";
import { HttpError } from "@/lib/http-error";

const URL = "http://api.test/items";
const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  fetchMock.mockReset();
});

function respond(body: string | null, status = 200) {
  fetchMock.mockResolvedValue(new Response(body, { status }));
}

function sentRequest() {
  const [url, init] = fetchMock.mock.calls[0];
  return { url, init: init!, headers: new Headers(init!.headers) };
}

describe("successful responses", () => {
  test("returns the whole parsed JSON body", async () => {
    const body = { message: "OK", statusCode: 200, metadata: { id: 1 } };
    respond(JSON.stringify(body));

    await expect(http(URL)).resolves.toEqual(body);
  });

  test.each([
    ["204 response", null, 204],
    ["200 response with an empty body", "", 200],
  ])("returns undefined for a %s", async (_name, body, status) => {
    respond(body, status);

    await expect(http(URL)).resolves.toBeUndefined();
  });
});

describe("request", () => {
  test("serializes json and sets the JSON content type", async () => {
    respond("{}");

    await http(URL, { method: "POST", json: { name: "Shoe", quantity: 2 } });

    const { init, headers } = sentRequest();
    expect(init.body).toBe('{"name":"Shoe","quantity":2}');
    expect(headers.get("Content-Type")).toBe("application/json");
  });

  test.each([
    [null, "null"],
    [0, "0"],
    [false, "false"],
  ])("sends %s as a JSON body", async (json, expected) => {
    respond("{}");

    await http(URL, { method: "POST", json });

    const { init, headers } = sentRequest();
    expect(init.body).toBe(expected);
    expect(headers.get("Content-Type")).toBe("application/json");
  });

  test("sends no body or content type without json", async () => {
    respond("{}");

    await http(URL);

    const { init, headers } = sentRequest();
    expect(init.body).toBeUndefined();
    expect(headers.has("Content-Type")).toBe(false);
  });

  test("passes the URL, caller headers and options to fetch", async () => {
    respond("{}");
    const { signal } = new AbortController();

    await http(URL, {
      method: "PATCH",
      signal,
      headers: { "x-client-id": "shop-1" },
      json: { quantity: 1 },
    });

    const { url, init, headers } = sentRequest();
    expect(url).toBe(URL);
    expect(init.method).toBe("PATCH");
    expect(init.signal).toBe(signal);
    expect(headers.get("x-client-id")).toBe("shop-1");
    expect(headers.get("Content-Type")).toBe("application/json");
  });
});

describe("errors", () => {
  test.each([
    [400, { status: "error", code: 400, message: "Invalid quantity" }],
    [403, { message: "Invalid API key" }],
    [500, { status: "error", code: 500, message: "Database is down" }],
  ])(
    "throws HttpError with the status and backend message for %i",
    async (status, body) => {
      respond(JSON.stringify(body), status);

      const error = await http(URL).catch((reason: unknown) => reason);

      expect(error).toBeInstanceOf(HttpError);
      expect(error).toMatchObject({
        name: "HttpError",
        status,
        message: body.message,
      });
    },
  );

  test.each([
    ["an HTML body", "<html>Bad Gateway</html>"],
    ["an empty body", ""],
    ["a null JSON body", "null"],
    ["no message", '{"code":502}'],
    ["an empty message", '{"message":""}'],
    ["a non-string message", '{"message":["required"]}'],
  ])("uses a fallback message for %s", async (_name, body) => {
    respond(body, 502);

    const error = await http(URL).catch((reason: unknown) => reason);

    expect(error).toBeInstanceOf(HttpError);
    expect(error).toMatchObject({
      status: 502,
      message: "Request failed with status 502",
    });
  });

  test.each([
    ["network failure", new TypeError("fetch failed")],
    ["abort", new DOMException("Aborted", "AbortError")],
  ])("rejects with the original error on a %s", async (_name, original) => {
    fetchMock.mockRejectedValue(original);

    await expect(http(URL)).rejects.toBe(original);
  });
});
