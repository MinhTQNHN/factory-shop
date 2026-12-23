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

it("groups the thousands from $1,000 up", () => {
  const large = renderToStaticMarkup(<Summary quote={{ subtotal: 125000, discount: 100000, shipping: 500, total: 123456789 }} />);
  expect(large).toContain("<dd>$1,250.00</dd>");
  expect(large).toContain("<dd>-$1,000.00</dd>");
  expect(large).toContain("<dd>$5.00</dd>");
  expect(large).toContain("$1,234,567.89");
  const small = renderToStaticMarkup(<Summary quote={{ subtotal: 99999, discount: 0, shipping: 0, total: 99999 }} />);
  expect(small).toContain("<dd>$999.99</dd>");
});
