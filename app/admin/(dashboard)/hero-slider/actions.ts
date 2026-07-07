"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const heroSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters").max(150),
  subtitle: z.string().trim().max(300).optional().or(z.literal("")),
  button_text: z.string().trim().max(50).optional().or(z.literal("")),
  button_url: z.string().trim().max(255).optional().or(z.literal("")),
  image_url: z.string().trim().url("Enter a valid image URL"),
  mobile_image_url: z.string().trim().url("Enter a valid image URL").optional().or(z.literal("")),
  display_order: z.coerce.number().int().min(0).default(0),
  status: z.coerce.boolean().default(true),
});

export type HeroSliderActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

function parseHeroForm(formData: FormData) {
  return heroSchema.safeParse({
    title: formData.get("title"),
    subtitle: formData.get("subtitle"),
    button_text: formData.get("button_text"),
    button_url: formData.get("button_url"),
    image_url: formData.get("image_url"),
    mobile_image_url: formData.get("mobile_image_url"),
    display_order: formData.get("display_order"),
    status: formData.get("status") === "on",
  });
}

export async function createHeroSlide(
  _prevState: HeroSliderActionState,
  formData: FormData,
): Promise<HeroSliderActionState> {
  const parsed = parseHeroForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("hero_sliders").insert({
    title: parsed.data.title,
    subtitle: parsed.data.subtitle || null,
    button_text: parsed.data.button_text || null,
    button_url: parsed.data.button_url || null,
    image_url: parsed.data.image_url,
    mobile_image_url: parsed.data.mobile_image_url || null,
    display_order: parsed.data.display_order,
    status: parsed.data.status,
  });

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/hero-slider");
  return { success: true, message: "Slide created successfully" };
}

export async function updateHeroSlide(
  id: string,
  _prevState: HeroSliderActionState,
  formData: FormData,
): Promise<HeroSliderActionState> {
  const parsed = parseHeroForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("hero_sliders")
    .update({
      title: parsed.data.title,
      subtitle: parsed.data.subtitle || null,
      button_text: parsed.data.button_text || null,
      button_url: parsed.data.button_url || null,
      image_url: parsed.data.image_url,
      mobile_image_url: parsed.data.mobile_image_url || null,
      display_order: parsed.data.display_order,
      status: parsed.data.status,
    })
    .eq("id", id);

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/hero-slider");
  return { success: true, message: "Slide updated successfully" };
}

export async function deleteHeroSlide(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("hero_sliders").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/hero-slider");
}

export async function toggleHeroSlideStatus(id: string, status: boolean) {
  const supabase = await createClient();
  const { error } = await supabase.from("hero_sliders").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/hero-slider");
}
