import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "./app.ts";

let server: Server;
let url = "";

beforeAll(async () => {
  server = createServer(createApp("no-such-folder"));
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => server.close());

const post = (body: string) => fetch(`${url}/api/quote`, { method: "POST", body });

describe("the API", () => {
  it("lists the products", async () => {
    const products = (await (await fetch(`${url}/api/products`)).json()) as { id: string }[];
    expect(products.map((p) => p.id)).toEqual(["mug", "tee", "cap"]);
  });

  it("quotes a cart", async () => {
    const res = await post(JSON.stringify({ lines: [{ productId: "tee", quantity: 2 }] }));
    expect(await res.json()).toEqual({ subtotal: 5000, discount: 0, shipping: 0, total: 5000 });
  });

  it("answers 400 with a reason, never 500, to a bad request", async () => {
    for (const body of ["{", "{}", JSON.stringify({ lines: [{ productId: "sofa", quantity: 1 }] })]) {
      const res = await post(body);
      expect(res.status).toBe(400);
      expect(((await res.json()) as { error: string }).error).toBeTruthy();
    }
  });
});
