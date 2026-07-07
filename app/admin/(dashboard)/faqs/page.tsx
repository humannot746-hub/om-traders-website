import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { FaqsTable } from "@/components/admin/faqs/FaqsTable";

export const metadata: Metadata = { title: "FAQs | Om Traders Admin" };

export default async function AdminFaqsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("faqs")
    .select("id, question, category, display_order, status")
    .order("display_order", { ascending: true });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-heading font-heading font-bold text-text-primary">FAQs</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage frequently asked questions shown on the website.
          </p>
        </div>
        <Button href="/admin/faqs/new">
          <Plus size={16} />
          Add FAQ
        </Button>
      </div>

      <FaqsTable faqs={data ?? []} />
    </div>
  );
}
