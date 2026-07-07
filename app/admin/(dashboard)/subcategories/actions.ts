"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const subcategorySchema = z.object({
  category_id: z.string().uuid("Select a category"),
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  display_order: z.coerce.number().int().min(0).default(0),
  status: z.coerce.boolean().default(true),
});

export type SubcategoryActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

function parseForm(formData: FormData) {
  return subcategorySchema.safeParse({
    category_id: formData.get("category_id"),
    name: formData.get("name"),
    description: formData.get("description"),
    display_order: formData.get("display_order"),
    status: formData.get("status") === "on",
  });
}

export async function createSubcategory(
  _prevState: SubcategoryActionState,
  formData: FormData,
): Promise<SubcategoryActionState> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("subcategories").insert({
    category_id: parsed.data.category_id,
    name: parsed.data.name,
    description: parsed.data.description || null,
    display_order: parsed.data.display_order,
    status: parsed.data.status,
    slug: "",
  });

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/subcategories");
  return { success: true, message: "Subcategory created successfully" };
}

export async function updateSubcategory(
  id: string,
  _prevState: SubcategoryActionState,
  formData: FormData,
): Promise<SubcategoryActionState> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("subcategories")
    .update({
      category_id: parsed.data.category_id,
      name: parsed.data.name,
      description: parsed.data.description || null,
      display_order: parsed.data.display_order,
      status: parsed.data.status,
    })
    .eq("id", id);

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/subcategories");
  return { success: true, message: "Subcategory updated successfully" };
}

export async function deleteSubcategory(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("subcategories")
    .update({ deleted_at: new Date().toISOString(), status: false })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/subcategories");
}

export async function toggleSubcategoryStatus(id: string, status: boolean) {
  const supabase = await createClient();
  const { error } = await supabase.from("subcategories").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/subcategories");
}
