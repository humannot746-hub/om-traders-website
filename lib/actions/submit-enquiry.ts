"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getClientIp } from "@/lib/get-client-ip";

const enquirySchema = z.object({
  customerName: z.string().trim().min(2).max(150),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/),
  email: z.string().trim().email().optional().or(z.literal("")),
  city: z.string().trim().max(100).optional().or(z.literal("")),
  productId: z.string().uuid().optional().or(z.literal("")),
  projectType: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

export type SubmitEnquiryInput = z.infer<typeof enquirySchema>;

export async function submitEnquiry(
  input: SubmitEnquiryInput,
): Promise<{ success: boolean; message: string }> {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, message: "Please check the form for errors." };
  }

  const supabase = await createClient();
  const ip = await getClientIp();

  // Vol 08 §14: 10 enquiry submissions per hour per IP.
  const { data: allowed, error: rateLimitError } = await supabase.rpc(
    "check_and_record_rate_limit",
    {
      p_identifier: ip,
      p_action: "enquiry",
      p_max_count: 10,
      p_window_seconds: 3600,
    },
  );

  if (rateLimitError || !allowed) {
    return {
      success: false,
      message: "You've submitted several enquiries recently. Please try again later or call us directly.",
    };
  }

  const { error } = await supabase.from("enquiries").insert({
    customer_name: parsed.data.customerName,
    mobile: parsed.data.mobile,
    email: parsed.data.email || null,
    city: parsed.data.city || null,
    product_id: parsed.data.productId || null,
    project_type: parsed.data.projectType || null,
    message: parsed.data.message || null,
  });

  if (error) {
    return { success: false, message: "Something went wrong. Please try again or call us directly." };
  }

  return { success: true, message: "Enquiry submitted successfully" };
}
