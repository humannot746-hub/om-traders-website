"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type ProfileActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

const nameSchema = z.object({
  full_name: z.string().trim().min(2, "Name must be at least 2 characters").max(150),
});

export async function updateProfileName(
  _prevState: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const parsed = nameSchema.safeParse({ full_name: formData.get("full_name") });
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, message: "Not authenticated" };

  const { error } = await supabase
    .from("users")
    .update({ full_name: parsed.data.full_name })
    .eq("id", user.id);

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/profile");
  return { success: true, message: "Profile updated successfully" };
}
