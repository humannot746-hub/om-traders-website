import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { FaqForm } from "@/components/admin/faqs/FaqForm";
import { updateFaq } from "@/app/admin/(dashboard)/faqs/actions";

export const metadata: Metadata = { title: "Edit FAQ | Om Traders Admin" };

export default async function EditFaqPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: faq } = await supabase
    .from("faqs")
    .select("id, question, answer, category, display_order, status")
    .eq("id", id)
    .single();

  if (!faq) notFound();

  const boundAction = updateFaq.bind(null, id);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">Edit FAQ</h1>
        <p className="mt-1 text-sm text-text-secondary">Update this FAQ entry.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <FaqForm action={boundAction} defaultValues={faq} submitLabel="Save Changes" />
      </div>
    </div>
  );
}
