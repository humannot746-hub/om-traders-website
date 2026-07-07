import { createClient } from "@/lib/supabase/server";

export type CategoryContent = {
  id: string;
  name: string;
  slug: string;
  description: string;
};

export async function getCategories(): Promise<CategoryContent[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("id, name, slug, description")
    .eq("status", true)
    .order("display_order", { ascending: true });

  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
  }));
}

export async function getCategoryBySlug(slug: string): Promise<CategoryContent | undefined> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("id, name, slug, description")
    .eq("slug", slug)
    .eq("status", true)
    .single();

  if (!data) return undefined;

  return { id: data.id, name: data.name, slug: data.slug, description: data.description ?? "" };
}
