import { createClient } from "@/lib/supabase/server";

export type GalleryItem = {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: string;
  description: string;
  imageUrl: string;
  featured: boolean;
};

export async function getGalleryItems(): Promise<GalleryItem[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("gallery")
    .select("id, title, location, description, image_url, featured, gallery_categories(name)")
    .eq("status", true)
    .is("deleted_at", null)
    .order("display_order", { ascending: true });

  return (data ?? []).map((row) => {
    const category = Array.isArray(row.gallery_categories)
      ? row.gallery_categories[0]
      : row.gallery_categories;
    return {
      id: row.id,
      slug: row.id,
      title: row.title,
      location: row.location ?? "",
      category: category?.name ?? "General",
      description: row.description ?? "",
      imageUrl: row.image_url,
      featured: row.featured,
    };
  });
}

export async function getFeaturedGalleryItems(limit = 4): Promise<GalleryItem[]> {
  const items = await getGalleryItems();
  return items.filter((item) => item.featured).slice(0, limit);
}

export async function getGalleryCategoryNames(): Promise<string[]> {
  const items = await getGalleryItems();
  return Array.from(new Set(items.map((item) => item.category)));
}
