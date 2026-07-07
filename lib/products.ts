// Superseded by services/products.ts + services/categories.ts (live Supabase
// data). Kept only as historical reference to the static sample catalogue;
// nothing in the app imports from this file anymore.
import { products, type Product } from "@/constants/products";

export function getAllProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((product) => product.featured).slice(0, limit);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((product) => product.categorySlug === categorySlug);
}

export function getProductBySlug(
  categorySlug: string,
  slug: string,
): Product | undefined {
  return products.find(
    (product) => product.categorySlug === categorySlug && product.slug === slug,
  );
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug)
    .slice(0, limit);
}

export function getCategoryBySlug(slug: string) {
  const match = products.find((product) => product.categorySlug === slug);
  if (!match) return undefined;
  return { name: match.categoryName, slug: match.categorySlug, description: "" };
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return products;

  return products.filter((product) =>
    [
      product.name,
      product.categoryName,
      product.material,
      product.color,
      product.finish,
    ]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}
