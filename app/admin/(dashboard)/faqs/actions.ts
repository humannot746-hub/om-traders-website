"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const faqSchema = z.object({
  question: z.string().trim().min(5, "Question must be at least 5 characters").max(300),
  answer: z.string().trim().min(5, "Answer must be at least 5 characters"),
  category: z.string().trim().max(100).optional().or(z.literal("")),
  display_order: z.coerce.number().int().min(0).default(0),
  status: z.coerce.boolean().default(true),
});

export type FaqActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function createFaq(
  _prevState: FaqActionState,
  formData: FormData,
): Promise<FaqActionState> {
  const parsed = faqSchema.safeParse({
    question: formData.get("question"),
    answer: formData.get("answer"),
    category: formData.get("category"),
    display_order: formData.get("display_order"),
    status: formData.get("status") === "on",
  });

  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("faqs").insert({
    question: parsed.data.question,
    answer: parsed.data.answer,
    category: parsed.data.category || null,
    display_order: parsed.data.display_order,
    status: parsed.data.status,
  });

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/faqs");
  return { success: true, message: "FAQ created successfully" };
}

export async function updateFaq(
  id: string,
  _prevState: FaqActionState,
  formData: FormData,
): Promise<FaqActionState> {
  const parsed = faqSchema.safeParse({
    question: formData.get("question"),
    answer: formData.get("answer"),
    category: formData.get("category"),
    display_order: formData.get("display_order"),
    status: formData.get("status") === "on",
  });

  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("faqs")
    .update({
      question: parsed.data.question,
      answer: parsed.data.answer,
      category: parsed.data.category || null,
      display_order: parsed.data.display_order,
      status: parsed.data.status,
    })
    .eq("id", id);

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/faqs");
  return { success: true, message: "FAQ updated successfully" };
}

export async function deleteFaq(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("faqs").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/faqs");
}

export async function toggleFaqStatus(id: string, status: boolean) {
  const supabase = await createClient();
  const { error } = await supabase.from("faqs").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/faqs");
}
