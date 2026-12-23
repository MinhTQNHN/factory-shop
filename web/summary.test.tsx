import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Summary } from "./summary.tsx";

it("shows the discount only when there is one", () => {
  const plain = renderToStaticMarkup(<Summary quote={{ subtotal: 1200, discount: 0, shipping: 500, total: 1700 }} />);
  expect(plain).toContain("$17.00");
  expect(plain).not.toContain("Discount");
  const off = renderToStaticMarkup(<Summary quote={{ subtotal: 10000, discount: 1000, shipping: 0, total: 9000 }} />);
  expect(off).toContain("-$10.00");
  expect(off).toContain("Free");
});
