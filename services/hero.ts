import { createClient } from "@/lib/supabase/server";

export type HeroSlide = {
  id: string;
  title: string;
  subtitle: string | null;
  buttonText: string | null;
  buttonUrl: string | null;
  imageUrl: string;
  mobileImageUrl: string | null;
};

export async function getActiveHeroSlides(): Promise<HeroSlide[]> {
  const supabase = await createClient();
  const nowIso = new Date().toISOString();
  const { data } = await supabase
    .from("hero_sliders")
    .select("id, title, subtitle, button_text, button_url, image_url, mobile_image_url")
    .eq("status", true)
    .or(`starts_at.is.null,starts_at.lte.${nowIso}`)
    .or(`ends_at.is.null,ends_at.gte.${nowIso}`)
    .order("display_order", { ascending: true });

  return (data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    buttonText: row.button_text,
    buttonUrl: row.button_url,
    imageUrl: row.image_url,
    mobileImageUrl: row.mobile_image_url,
  }));
}
