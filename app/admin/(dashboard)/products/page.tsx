import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { ProductsTable } from "@/components/admin/products/ProductsTable";

export const metadata: Metadata = { title: "Products | Om Traders Admin" };

export default async function AdminProductsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("id, product_name, slug, material, featured, status, categories(name)")
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-heading font-heading font-bold text-text-primary">Products</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage the full product catalogue shown on the website.
          </p>
        </div>
        <Button href="/admin/products/new">
          <Plus size={16} />
          Add Product
        </Button>
      </div>

      <ProductsTable products={data ?? []} />
    </div>
  );
}
