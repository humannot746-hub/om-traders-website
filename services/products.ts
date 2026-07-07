import { createClient } from "@/lib/supabase/server";

export type ProductImage = { url: string; alt: string; isPrimary: boolean };

export type Product = {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  material: string;
  finish: string;
  color: string;
  size: string;
  thickness: string;
  application: string;
  shortDescription: string;
  description: string;
  featured: boolean;
  newArrival: boolean;
  popular: boolean;
  images: ProductImage[];
};

const PRODUCT_SELECT =
  "id, slug, product_name, short_description, description, material, finish, color, size, thickness, application, featured, new_arrival, popular, category_id, categories(name, slug), product_images(image_url, alt_text, is_primary)";

type ProductRow = {
  id: string;
  slug: string;
  product_name: string;
  short_description: string | null;
  description: string | null;
  material: string | null;
  finish: string | null;
  color: string | null;
  size: string | null;
  thickness: string | null;
  application: string | null;
  featured: boolean;
  new_arrival: boolean;
  popular: boolean;
  category_id: string;
  categories: { name: string; slug: string } | { name: string; slug: string }[] | null;
  product_images: { image_url: string; alt_text: string | null; is_primary: boolean }[] | null;
};

function mapProduct(row: ProductRow): Product {
  const category = Array.isArray(row.categories) ? row.categories[0] : row.categories;
  const images = (row.product_images ?? [])
    .slice()
    .sort((a, b) => Number(b.is_primary) - Number(a.is_primary))
    .map((img) => ({ url: img.image_url, alt: img.alt_text ?? row.product_name, isPrimary: img.is_primary }));

  return {
    id: row.id,
    slug: row.slug,
    name: row.product_name,
    categoryId: row.category_id,
    categorySlug: category?.slug ?? "",
    categoryName: category?.name ?? "",
    material: row.material ?? "",
    finish: row.finish ?? "",
    color: row.color ?? "",
    size: row.size ?? "",
    thickness: row.thickness ?? "",
    application: row.application ?? "",
    shortDescription: row.short_description ?? "",
    description: row.description ?? "",
    featured: row.featured,
    newArrival: row.new_arrival,
    popular: row.popular,
    images,
  };
}

export async function getAllProducts(): Promise<Product[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", true)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  return (data ?? []).map((row) => mapProduct(row as unknown as ProductRow));
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", true)
    .eq("featured", true)
    .is("deleted_at", null)
    .order("created_at", { ascending: false })
    .limit(limit);

  return (data ?? []).map((row) => mapProduct(row as unknown as ProductRow));
}

export async function getProductsByCategorySlug(categorySlug: string): Promise<Product[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", true)
    .is("deleted_at", null)
    .eq("categories.slug", categorySlug)
    .order("created_at", { ascending: false });

  return (data ?? [])
    .filter((row) => row.categories)
    .map((row) => mapProduct(row as unknown as ProductRow));
}

export async function getProductBySlug(
  categorySlug: string,
  slug: string,
): Promise<Product | undefined> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", true)
    .is("deleted_at", null)
    .eq("slug", slug)
    .eq("categories.slug", categorySlug)
    .maybeSingle();

  if (!data || !data.categories) return undefined;
  return mapProduct(data as unknown as ProductRow);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", true)
    .is("deleted_at", null)
    .eq("category_id", product.categoryId)
    .neq("id", product.id)
    .limit(limit);

  return (data ?? []).map((row) => mapProduct(row as unknown as ProductRow));
}
