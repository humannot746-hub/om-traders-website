"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const settingsSchema = z.object({
  company_name: z.string().trim().min(2).max(150),
  phone: z.string().trim().max(15).optional().or(z.literal("")),
  whatsapp_number: z.string().trim().max(15).optional().or(z.literal("")),
  email: z.string().trim().email("Enter a valid email").optional().or(z.literal("")),
  address: z.string().trim().max(500).optional().or(z.literal("")),
  google_map_url: z.string().trim().url("Enter a valid URL").optional().or(z.literal("")),
  instagram_url: z.string().trim().url("Enter a valid URL").optional().or(z.literal("")),
  facebook_url: z.string().trim().url("Enter a valid URL").optional().or(z.literal("")),
  youtube_url: z.string().trim().url("Enter a valid URL").optional().or(z.literal("")),
  meta_title: z.string().trim().max(60).optional().or(z.literal("")),
  meta_description: z.string().trim().max(160).optional().or(z.literal("")),
  footer_content: z.string().trim().max(1000).optional().or(z.literal("")),
  copyright_text: z.string().trim().max(200).optional().or(z.literal("")),
});

export type SettingsActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function updateWebsiteSettings(
  id: string,
  _prevState: SettingsActionState,
  formData: FormData,
): Promise<SettingsActionState> {
  const parsed = settingsSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const { company_name, ...rest } = parsed.data;
  const cleaned = Object.fromEntries(
    Object.entries(rest).map(([key, value]) => [key, value || null]),
  ) as { [K in keyof typeof rest]: string | null };

  const supabase = await createClient();
  const { error } = await supabase
    .from("website_settings")
    .update({ company_name, ...cleaned })
    .eq("id", id);

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/settings");
  revalidatePath("/", "layout");
  return { success: true, message: "Settings updated successfully" };
}
