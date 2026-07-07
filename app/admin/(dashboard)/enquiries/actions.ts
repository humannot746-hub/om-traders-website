"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const ENQUIRY_STATUSES = ["New", "Contacted", "Quotation Sent", "Converted", "Closed"] as const;

export async function updateEnquiryStatus(id: string, status: (typeof ENQUIRY_STATUSES)[number]) {
  const parsed = z.enum(ENQUIRY_STATUSES).safeParse(status);
  if (!parsed.success) throw new Error("Invalid status");

  const supabase = await createClient();
  const { error } = await supabase.from("enquiries").update({ status: parsed.data }).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/enquiries");
  revalidatePath(`/admin/enquiries/${id}`);
}

export async function assignEnquiry(id: string, userId: string | null) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("enquiries")
    .update({ assigned_to: userId })
    .eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/enquiries");
  revalidatePath(`/admin/enquiries/${id}`);
}

export type NotesActionState = { success: boolean; message: string };

export async function updateEnquiryNotes(
  id: string,
  _prevState: NotesActionState,
  formData: FormData,
): Promise<NotesActionState> {
  const notes = z.string().trim().max(2000).parse(formData.get("notes") ?? "");

  const supabase = await createClient();
  const { error } = await supabase.from("enquiries").update({ notes }).eq("id", id);

  if (error) return { success: false, message: error.message };

  revalidatePath(`/admin/enquiries/${id}`);
  return { success: true, message: "Notes saved" };
}

export async function deleteEnquiry(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("enquiries").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/enquiries");
}
