"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getClientIp } from "@/lib/get-client-ip";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export type LoginResult = { success: boolean; message: string };

export async function attemptLogin(email: string, password: string): Promise<LoginResult> {
  const parsed = loginSchema.safeParse({ email, password });
  if (!parsed.success) {
    return { success: false, message: "Enter a valid email and password." };
  }

  const supabase = await createClient();
  const ip = await getClientIp();

  // Vol 08 §14: 5 login attempts per minute per IP.
  const { data: allowed, error: rateLimitError } = await supabase.rpc(
    "check_and_record_rate_limit",
    {
      p_identifier: ip,
      p_action: "login",
      p_max_count: 5,
      p_window_seconds: 60,
    },
  );

  if (rateLimitError || !allowed) {
    return {
      success: false,
      message: "Too many login attempts. Please wait a minute and try again.",
    };
  }

  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return { success: false, message: "Invalid email or password. Please try again." };
  }

  return { success: true, message: "Signed in successfully" };
}
