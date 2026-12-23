/** The API, plus the built web app when there is one. */
import { readFile } from "node:fs/promises";
import type { IncomingMessage, RequestListener, ServerResponse } from "node:http";
import { extname, join, normalize } from "node:path";
import { PRODUCTS } from "./products.ts";
import { quote, QuoteError, type CartLine } from "./quote.ts";

const TYPES: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const MAX_BODY = 100_000;

const json = (res: ServerResponse, status: number, body: unknown) =>
  res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));

async function readJson(req: IncomingMessage): Promise<unknown> {
  let text = "";
  for await (const chunk of req) {
    text += chunk;
    if (text.length > MAX_BODY) throw new QuoteError("The request is too large.");
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new QuoteError("The request is not valid JSON.");
  }
}

function parseCart(body: unknown): { lines: CartLine[]; coupon: string | null } {
  const { lines, coupon } = (body ?? {}) as { lines?: unknown; coupon?: unknown };
  if (!Array.isArray(lines)) throw new QuoteError("lines must be a list.");
  return { lines: lines as CartLine[], coupon: typeof coupon === "string" && coupon.trim() ? coupon : null };
}

export function createApp(webDir: string): RequestListener {
  return async (req, res) => {
    const { pathname } = new URL(req.url ?? "/", "http://localhost");
    try {
      if (req.method === "GET" && pathname === "/api/products") return void json(res, 200, PRODUCTS);
      if (req.method === "POST" && pathname === "/api/quote") {
        const { lines, coupon } = parseCart(await readJson(req));
        return void json(res, 200, quote(lines, coupon));
      }
      if (req.method !== "GET" || pathname.startsWith("/api/")) return void json(res, 404, { error: "Not found." });
      const file = normalize(pathname === "/" ? "/index.html" : pathname);
      const body = await readFile(join(webDir, file)).catch(() => null);
      if (!body) return void json(res, 404, { error: "Not found." });
      res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(body);
    } catch (err) {
      if (err instanceof QuoteError) return void json(res, 400, { error: err.message });
      console.error(err);
      json(res, 500, { error: "Something went wrong." });
    }
  };
}
