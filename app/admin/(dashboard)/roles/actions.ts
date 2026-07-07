"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export async function togglePermission(roleId: string, permissionId: string, granted: boolean) {
  const supabase = await createClient();

  if (granted) {
    const { error } = await supabase
      .from("role_permissions")
      .insert({ role_id: roleId, permission_id: permissionId });
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase
      .from("role_permissions")
      .delete()
      .eq("role_id", roleId)
      .eq("permission_id", permissionId);
    if (error) throw new Error(error.message);
  }

  revalidatePath("/admin/roles");
}

const roleSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(50),
  description: z.string().trim().max(500).optional().or(z.literal("")),
});

export type RoleActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function createRole(
  _prevState: RoleActionState,
  formData: FormData,
): Promise<RoleActionState> {
  const parsed = roleSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
  });

  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("roles").insert({
    name: parsed.data.name,
    description: parsed.data.description || null,
  });

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/roles");
  return { success: true, message: "Role created successfully" };
}

export async function deleteRole(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("roles").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/roles");
}
