import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SubcategoryForm } from "@/components/admin/subcategories/SubcategoryForm";
import { updateSubcategory } from "@/app/admin/(dashboard)/subcategories/actions";

export const metadata: Metadata = { title: "Edit Sub Category | Om Traders Admin" };

export default async function EditSubcategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: subcategory }, { data: categories }] = await Promise.all([
    supabase
      .from("subcategories")
      .select("id, category_id, name, description, display_order, status")
      .eq("id", id)
      .single(),
    supabase.from("categories").select("id, name").order("display_order", { ascending: true }),
  ]);

  if (!subcategory) notFound();

  const boundAction = updateSubcategory.bind(null, id);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Edit Sub Category
        </h1>
        <p className="mt-1 text-sm text-text-secondary">Update &ldquo;{subcategory.name}&rdquo;.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <SubcategoryForm
          action={boundAction}
          categories={categories ?? []}
          defaultValues={subcategory}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}
