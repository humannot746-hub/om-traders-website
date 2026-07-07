"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const categorySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  display_order: z.coerce.number().int().min(0).default(0),
  status: z.coerce.boolean().default(true),
});

export type CategoryActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function createCategory(
  _prevState: CategoryActionState,
  formData: FormData,
): Promise<CategoryActionState> {
  const parsed = categorySchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    display_order: formData.get("display_order"),
    status: formData.get("status") === "on",
  });

  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("categories").insert({
    name: parsed.data.name,
    description: parsed.data.description || null,
    display_order: parsed.data.display_order,
    status: parsed.data.status,
    slug: "",
  });

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/admin/categories");
  return { success: true, message: "Category created successfully" };
}

export async function updateCategory(
  id: string,
  _prevState: CategoryActionState,
  formData: FormData,
): Promise<CategoryActionState> {
  const parsed = categorySchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    display_order: formData.get("display_order"),
    status: formData.get("status") === "on",
  });

  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("categories")
    .update({
      name: parsed.data.name,
      description: parsed.data.description || null,
      display_order: parsed.data.display_order,
      status: parsed.data.status,
    })
    .eq("id", id);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/admin/categories");
  return { success: true, message: "Category updated successfully" };
}

export async function deleteCategory(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("categories")
    .update({ deleted_at: new Date().toISOString(), status: false })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/admin/categories");
}

export async function toggleCategoryStatus(id: string, status: boolean) {
  const supabase = await createClient();
  const { error } = await supabase.from("categories").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/categories");
}
