import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ProductForm } from "@/components/admin/products/ProductForm";
import { createProduct } from "@/app/admin/(dashboard)/products/actions";

export const metadata: Metadata = { title: "Add Product | Om Traders Admin" };

export default async function NewProductPage() {
  const supabase = await createClient();
  const [{ data: categories }, { data: subcategories }] = await Promise.all([
    supabase.from("categories").select("id, name").order("display_order"),
    supabase.from("subcategories").select("id, name, category_id").order("display_order"),
  ]);

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Add Product
        </h1>
        <p className="mt-1 text-sm text-text-secondary">Create a new product listing.</p>
      </div>

      <ProductForm
        action={createProduct}
        categories={categories ?? []}
        subcategories={subcategories ?? []}
        submitLabel="Create Product"
      />
    </div>
  );
}
