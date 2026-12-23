import type { Product } from "../server/products.ts";
import type { CartLine, Quote } from "../server/quote.ts";

export type { CartLine, Product, Quote };

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("/api/products");
  if (!res.ok) throw new Error("The products could not be loaded.");
  return (await res.json()) as Product[];
}

export async function fetchQuote(lines: CartLine[], coupon: string): Promise<Quote> {
  const res = await fetch("/api/quote", { method: "POST", body: JSON.stringify({ lines, coupon }) });
  const body = (await res.json()) as Quote & { error?: string };
  if (!res.ok) throw new Error(body.error ?? "The price could not be calculated.");
  return body;
}
