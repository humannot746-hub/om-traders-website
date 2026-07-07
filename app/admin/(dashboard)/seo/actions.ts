"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const seoSchema = z.object({
  page_path: z.string().trim().min(1, "Page path is required").max(255),
  meta_title: z.string().trim().max(60).optional().or(z.literal("")),
  meta_description: z.string().trim().max(160).optional().or(z.literal("")),
  canonical_url: z.string().trim().max(255).optional().or(z.literal("")),
  og_image_url: z.string().trim().url("Enter a valid URL").optional().or(z.literal("")),
});

export type SeoActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

function parseSeoForm(formData: FormData) {
  return seoSchema.safeParse({
    page_path: formData.get("page_path"),
    meta_title: formData.get("meta_title"),
    meta_description: formData.get("meta_description"),
    canonical_url: formData.get("canonical_url"),
    og_image_url: formData.get("og_image_url"),
  });
}

export async function createSeoPage(
  _prevState: SeoActionState,
  formData: FormData,
): Promise<SeoActionState> {
  const parsed = parseSeoForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("seo_pages").insert({
    page_path: parsed.data.page_path,
    meta_title: parsed.data.meta_title || null,
    meta_description: parsed.data.meta_description || null,
    canonical_url: parsed.data.canonical_url || null,
    og_image_url: parsed.data.og_image_url || null,
  });

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/seo");
  return { success: true, message: "SEO entry created successfully" };
}

export async function updateSeoPage(
  id: string,
  _prevState: SeoActionState,
  formData: FormData,
): Promise<SeoActionState> {
  const parsed = parseSeoForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("seo_pages")
    .update({
      page_path: parsed.data.page_path,
      meta_title: parsed.data.meta_title || null,
      meta_description: parsed.data.meta_description || null,
      canonical_url: parsed.data.canonical_url || null,
      og_image_url: parsed.data.og_image_url || null,
    })
    .eq("id", id);

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/seo");
  return { success: true, message: "SEO entry updated successfully" };
}

export async function deleteSeoPage(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("seo_pages").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/seo");
}
