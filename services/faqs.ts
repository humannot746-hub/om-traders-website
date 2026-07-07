import { createClient } from "@/lib/supabase/server";

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
  category: string;
};

export async function getFaqs(): Promise<FaqEntry[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("faqs")
    .select("id, question, answer, category")
    .eq("status", true)
    .order("display_order", { ascending: true });

  return (data ?? []).map((row) => ({
    id: row.id,
    question: row.question,
    answer: row.answer,
    category: row.category ?? "General",
  }));
}

export async function getFaqCategories(faqs: FaqEntry[]): Promise<string[]> {
  return Array.from(new Set(faqs.map((f) => f.category)));
}
