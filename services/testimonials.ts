import { createClient } from "@/lib/supabase/server";

export type Testimonial = {
  id: string;
  name: string;
  city: string;
  rating: number;
  review: string;
  photoUrl: string | null;
};

export async function getApprovedTestimonials(limit?: number): Promise<Testimonial[]> {
  const supabase = await createClient();
  let query = supabase
    .from("testimonials")
    .select("id, customer_name, city, rating, review, photo_url")
    .eq("status", "Approved")
    .order("created_at", { ascending: false });

  if (limit) query = query.limit(limit);

  const { data } = await query;

  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.customer_name,
    city: row.city ?? "",
    rating: row.rating,
    review: row.review,
    photoUrl: row.photo_url,
  }));
}
