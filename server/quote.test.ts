import { describe, expect, it } from "vitest";
import { quote } from "./quote.ts";

describe("quote", () => {
  it("adds up the lines", () => {
    expect(quote([{ productId: "mug", quantity: 2 }, { productId: "cap", quantity: 1 }])).toMatchObject({ subtotal: 4200, discount: 0 });
  });

  it("charges shipping on small orders only", () => {
    expect(quote([{ productId: "mug", quantity: 1 }]).shipping).toBe(500);
    expect(quote([{ productId: "tee", quantity: 2 }]).shipping).toBe(0);
    expect(quote([])).toEqual({ subtotal: 0, discount: 0, shipping: 0, total: 0 });
  });

  it("takes a coupon off the goods, not the shipping", () => {
    expect(quote([{ productId: "mug", quantity: 1 }], "WELCOME10")).toEqual({ subtotal: 1200, discount: 120, shipping: 500, total: 1580 });
  });

  it("takes a coupon in any case", () => {
    expect(quote([{ productId: "tee", quantity: 4 }], "welcome10")).toEqual({ subtotal: 10000, discount: 1000, shipping: 0, total: 9000 });
  });

  it("refuses what it does not know", () => {
    expect(() => quote([{ productId: "sofa", quantity: 1 }])).toThrow("Unknown product");
    expect(() => quote([{ productId: "mug", quantity: 0.5 }])).toThrow("whole number");
    expect(() => quote([{ productId: "mug", quantity: 1 }], "NOPE")).toThrow("not valid");
  });
});
