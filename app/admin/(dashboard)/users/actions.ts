"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const userSchema = z.object({
  id: z.string().uuid("Enter a valid Auth User ID (UUID)"),
  full_name: z.string().trim().min(2, "Name must be at least 2 characters").max(150),
  email: z.string().trim().email("Enter a valid email address"),
  role_id: z.string().uuid("Select a role"),
  status: z.coerce.boolean().default(true),
});

export type UserActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function createUserProfile(
  _prevState: UserActionState,
  formData: FormData,
): Promise<UserActionState> {
  const parsed = userSchema.safeParse({
    id: formData.get("id"),
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    role_id: formData.get("role_id"),
    status: formData.get("status") === "on",
  });

  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("users").insert({
    id: parsed.data.id,
    full_name: parsed.data.full_name,
    email: parsed.data.email,
    role_id: parsed.data.role_id,
    status: parsed.data.status,
  });

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/users");
  return { success: true, message: "User added successfully" };
}

const updateSchema = userSchema.omit({ id: true, email: true });

export async function updateUser(
  id: string,
  _prevState: UserActionState,
  formData: FormData,
): Promise<UserActionState> {
  const parsed = updateSchema.safeParse({
    full_name: formData.get("full_name"),
    role_id: formData.get("role_id"),
    status: formData.get("status") === "on",
  });

  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("users")
    .update({
      full_name: parsed.data.full_name,
      role_id: parsed.data.role_id,
      status: parsed.data.status,
    })
    .eq("id", id);

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/users");
  return { success: true, message: "User updated successfully" };
}

export async function toggleUserStatus(id: string, status: boolean) {
  const supabase = await createClient();
  const { error } = await supabase.from("users").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/users");
}
