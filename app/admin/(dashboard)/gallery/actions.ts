"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const gallerySchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters").max(150),
  location: z.string().trim().max(150).optional().or(z.literal("")),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  image_url: z.string().trim().url("Enter a valid image URL"),
  featured: z.coerce.boolean().default(false),
  display_order: z.coerce.number().int().min(0).default(0),
  status: z.coerce.boolean().default(true),
});

export type GalleryActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

function parseGalleryForm(formData: FormData) {
  return gallerySchema.safeParse({
    title: formData.get("title"),
    location: formData.get("location"),
    description: formData.get("description"),
    image_url: formData.get("image_url"),
    featured: formData.get("featured") === "on",
    display_order: formData.get("display_order"),
    status: formData.get("status") === "on",
  });
}

export async function createGalleryItem(
  _prevState: GalleryActionState,
  formData: FormData,
): Promise<GalleryActionState> {
  const parsed = parseGalleryForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("gallery").insert({
    title: parsed.data.title,
    location: parsed.data.location || null,
    description: parsed.data.description || null,
    image_url: parsed.data.image_url,
    featured: parsed.data.featured,
    display_order: parsed.data.display_order,
    status: parsed.data.status,
  });

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/gallery");
  return { success: true, message: "Gallery item created successfully" };
}

export async function updateGalleryItem(
  id: string,
  _prevState: GalleryActionState,
  formData: FormData,
): Promise<GalleryActionState> {
  const parsed = parseGalleryForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("gallery")
    .update({
      title: parsed.data.title,
      location: parsed.data.location || null,
      description: parsed.data.description || null,
      image_url: parsed.data.image_url,
      featured: parsed.data.featured,
      display_order: parsed.data.display_order,
      status: parsed.data.status,
    })
    .eq("id", id);

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/gallery");
  return { success: true, message: "Gallery item updated successfully" };
}

export async function deleteGalleryItem(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("gallery")
    .update({ deleted_at: new Date().toISOString(), status: false })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/gallery");
}

export async function toggleGalleryStatus(id: string, status: boolean) {
  const supabase = await createClient();
  const { error } = await supabase.from("gallery").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/gallery");
}
