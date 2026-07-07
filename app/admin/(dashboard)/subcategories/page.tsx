import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { SubcategoriesTable } from "@/components/admin/subcategories/SubcategoriesTable";

export const metadata: Metadata = { title: "Sub Categories | Om Traders Admin" };

export default async function AdminSubcategoriesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("subcategories")
    .select("id, name, slug, display_order, status, categories(name)")
    .is("deleted_at", null)
    .order("display_order", { ascending: true });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-heading font-heading font-bold text-text-primary">
            Sub Categories
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage subcategories within each product category.
          </p>
        </div>
        <Button href="/admin/subcategories/new">
          <Plus size={16} />
          Add Sub Category
        </Button>
      </div>

      <SubcategoriesTable subcategories={data ?? []} />
    </div>
  );
}
