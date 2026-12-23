export interface Product {
  id: string;
  name: string;
  /** Cents. All money in this project is whole cents. */
  price: number;
}

export const PRODUCTS: readonly Product[] = [
  { id: "mug", name: "Mug", price: 1200 },
  { id: "tee", name: "T-shirt", price: 2500 },
  { id: "cap", name: "Cap", price: 1800 },
];
