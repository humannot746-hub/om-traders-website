import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { SeoPagesTable } from "@/components/admin/seo/SeoPagesTable";

export const metadata: Metadata = { title: "SEO | Om Traders Admin" };

export default async function AdminSeoPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("seo_pages")
    .select("id, page_path, meta_title")
    .order("page_path");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-heading font-heading font-bold text-text-primary">SEO</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Override meta titles, descriptions and canonical URLs per page.
          </p>
        </div>
        <Button href="/admin/seo/new">
          <Plus size={16} />
          Add SEO Entry
        </Button>
      </div>

      <SeoPagesTable pages={data ?? []} />
    </div>
  );
}
