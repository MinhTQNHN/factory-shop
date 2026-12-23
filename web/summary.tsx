import type { Quote } from "./api.ts";
import { money } from "./money.ts";

export function Summary({ quote }: { quote: Quote }) {
  return (
    <dl aria-label="Summary">
      <dt>Subtotal</dt>
      <dd>{money(quote.subtotal)}</dd>
      {quote.discount > 0 && (
        <>
          <dt>Discount</dt>
          <dd>-{money(quote.discount)}</dd>
        </>
      )}
      <dt>Shipping</dt>
      <dd>{quote.shipping ? money(quote.shipping) : "Free"}</dd>
      <dt className="total">Total</dt>
      <dd className="total">{money(quote.total)}</dd>
    </dl>
  );
}
