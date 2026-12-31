import { ALL_PRODUCTS, Product } from "./catalog";

// The owner confirmed these two missing ingredients on 31 Dec 2026.
// Update only the old published allergen notes; keep local custom notes and
// every other field, including price, order details and product photography.
const formerNotes: Record<string, string> = {
  "nankhatai": "100% Eggless • Contains dairy & wheat",
  "karachi-biscuits": "100% Eggless • Contains cashews & dairy",
};

export function refreshCatalogAllergens(products: Product[]): Product[] {
  const published = new Map(ALL_PRODUCTS.map((product) => [product.slug, product]));
  return products.map((product) => {
    const current = published.get(product.slug);
    return current && formerNotes[product.slug] === product.allergyNote
      ? { ...product, allergyNote: current.allergyNote }
      : product;
  });
}
