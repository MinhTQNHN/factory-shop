/** What a cart costs. Pure: no clock, no storage. */
import { PRODUCTS } from "./products.ts";

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface Quote {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export class QuoteError extends Error {}

/** Coupon code → percent off. */
const COUPONS: Record<string, number> = { WELCOME10: 10, VIP25: 25 };

const SHIPPING = 500;
const FREE_SHIPPING_FROM = 5000;

export function quote(lines: readonly CartLine[], coupon: string | null = null): Quote {
  let subtotal = 0;
  for (const line of lines) {
    const product = PRODUCTS.find((p) => p.id === line.productId);
    if (!product) throw new QuoteError(`Unknown product: ${line.productId}`);
    if (!Number.isInteger(line.quantity) || line.quantity < 1) throw new QuoteError("Quantity must be a whole number above 0.");
    subtotal += product.price * line.quantity;
  }
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING;
  const percent = coupon ? COUPONS[coupon.trim().toUpperCase()] : 0;
  if (percent === undefined) throw new QuoteError("This coupon is not valid.");
  const discount = Math.round(((subtotal + shipping) * percent) / 100);
  return { subtotal, discount, shipping, total: subtotal + shipping - discount };
}
