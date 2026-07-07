import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { CategoriesTable } from "@/components/admin/categories/CategoriesTable";

export const metadata: Metadata = { title: "Categories | Om Traders Admin" };

export default async function AdminCategoriesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("id, name, slug, display_order, status")
    .is("deleted_at", null)
    .order("display_order", { ascending: true });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-heading font-heading font-bold text-text-primary">
            Categories
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage the product categories shown across the website.
          </p>
        </div>
        <Button href="/admin/categories/new">
          <Plus size={16} />
          Add Category
        </Button>
      </div>

      <CategoriesTable categories={data ?? []} />
    </div>
  );
}
