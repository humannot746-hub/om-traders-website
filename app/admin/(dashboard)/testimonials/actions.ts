"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const testimonialSchema = z.object({
  customer_name: z.string().trim().min(2, "Name must be at least 2 characters").max(150),
  city: z.string().trim().max(100).optional().or(z.literal("")),
  review: z.string().trim().min(5, "Review must be at least 5 characters"),
  rating: z.coerce.number().int().min(1).max(5),
  photo_url: z.string().trim().url("Enter a valid URL").optional().or(z.literal("")),
  status: z.enum(["Pending", "Approved", "Rejected"]).default("Pending"),
});

export type TestimonialActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

function parseTestimonialForm(formData: FormData) {
  return testimonialSchema.safeParse({
    customer_name: formData.get("customer_name"),
    city: formData.get("city"),
    review: formData.get("review"),
    rating: formData.get("rating"),
    photo_url: formData.get("photo_url"),
    status: formData.get("status"),
  });
}

export async function createTestimonial(
  _prevState: TestimonialActionState,
  formData: FormData,
): Promise<TestimonialActionState> {
  const parsed = parseTestimonialForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("testimonials").insert({
    customer_name: parsed.data.customer_name,
    city: parsed.data.city || null,
    review: parsed.data.review,
    rating: parsed.data.rating,
    photo_url: parsed.data.photo_url || null,
    status: parsed.data.status,
  });

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/testimonials");
  return { success: true, message: "Testimonial created successfully" };
}

export async function updateTestimonial(
  id: string,
  _prevState: TestimonialActionState,
  formData: FormData,
): Promise<TestimonialActionState> {
  const parsed = parseTestimonialForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("testimonials")
    .update({
      customer_name: parsed.data.customer_name,
      city: parsed.data.city || null,
      review: parsed.data.review,
      rating: parsed.data.rating,
      photo_url: parsed.data.photo_url || null,
      status: parsed.data.status,
    })
    .eq("id", id);

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin/testimonials");
  return { success: true, message: "Testimonial updated successfully" };
}

export async function deleteTestimonial(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("testimonials").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/testimonials");
}

export async function setTestimonialStatus(id: string, status: "Approved" | "Rejected" | "Pending") {
  const supabase = await createClient();
  const { error } = await supabase.from("testimonials").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/testimonials");
}
