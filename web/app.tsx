import { useEffect, useState } from "react";
import { fetchProducts, fetchQuote, type Product, type Quote } from "./api.ts";
import { money } from "./money.ts";
import { Summary } from "./summary.tsx";

export function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [coupon, setCoupon] = useState("");
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts().then(setProducts, (err: Error) => setError(err.message));
  }, []);

  useEffect(() => {
    let current = true;
    const lines = Object.entries(quantities).filter(([, quantity]) => quantity > 0).map(([productId, quantity]) => ({ productId, quantity }));
    fetchQuote(lines, coupon).then(
      (next) => { if (current) { setQuote(next); setError(""); } },
      (err: Error) => { if (current) setError(err.message); },
    );
    return () => { current = false; };
  }, [quantities, coupon]);

  return (
    <main>
      <h1>Shop</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <span>{p.name}</span>
            <span>{money(p.price)}</span>
            <input
              type="number"
              min={0}
              aria-label={`Quantity of ${p.name}`}
              value={quantities[p.id] ?? 0}
              onChange={(e) => setQuantities({ ...quantities, [p.id]: Math.max(0, Math.trunc(Number(e.target.value))) })}
            />
          </li>
        ))}
      </ul>
      <label>
        Coupon <input value={coupon} onChange={(e) => setCoupon(e.target.value)} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      {quote && <Summary quote={quote} />}
    </main>
  );
}
