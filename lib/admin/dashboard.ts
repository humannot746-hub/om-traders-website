import { createClient } from "@/lib/supabase/server";

export type DashboardStats = {
  totalProducts: number;
  totalCategories: number;
  totalGalleryImages: number;
  totalEnquiries: number;
  todaysEnquiries: number;
};

export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createClient();
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const [products, categories, gallery, enquiries, todaysEnquiries] = await Promise.all([
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("categories").select("id", { count: "exact", head: true }),
    supabase.from("gallery").select("id", { count: "exact", head: true }),
    supabase.from("enquiries").select("id", { count: "exact", head: true }),
    supabase
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .gte("created_at", startOfToday.toISOString()),
  ]);

  return {
    totalProducts: products.count ?? 0,
    totalCategories: categories.count ?? 0,
    totalGalleryImages: gallery.count ?? 0,
    totalEnquiries: enquiries.count ?? 0,
    todaysEnquiries: todaysEnquiries.count ?? 0,
  };
}

export async function getRecentEnquiries(limit = 5) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("enquiries")
    .select("id, customer_name, mobile, status, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}

export async function getRecentActivity(limit = 8) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("activity_logs")
    .select("id, action, entity_type, description, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}
