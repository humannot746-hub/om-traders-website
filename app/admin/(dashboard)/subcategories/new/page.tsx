import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { SubcategoryForm } from "@/components/admin/subcategories/SubcategoryForm";
import { createSubcategory } from "@/app/admin/(dashboard)/subcategories/actions";

export const metadata: Metadata = { title: "Add Sub Category | Om Traders Admin" };

export default async function NewSubcategoryPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("id, name")
    .order("display_order", { ascending: true });

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Add Sub Category
        </h1>
        <p className="mt-1 text-sm text-text-secondary">Create a new subcategory.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <SubcategoryForm
          action={createSubcategory}
          categories={categories ?? []}
          submitLabel="Create Sub Category"
        />
      </div>
    </div>
  );
}
