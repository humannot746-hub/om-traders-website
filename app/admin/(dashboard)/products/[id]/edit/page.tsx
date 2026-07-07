import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProductForm } from "@/components/admin/products/ProductForm";
import { updateProduct } from "@/app/admin/(dashboard)/products/actions";

export const metadata: Metadata = { title: "Edit Product | Om Traders Admin" };

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: product }, { data: categories }, { data: subcategories }, { data: images }, { data: attributes }] =
    await Promise.all([
      supabase
        .from("products")
        .select(
          "id, category_id, subcategory_id, product_name, short_description, description, material, finish, color, size, thickness, application, availability, featured, new_arrival, popular, status, meta_title, meta_description",
        )
        .eq("id", id)
        .single(),
      supabase.from("categories").select("id, name").order("display_order"),
      supabase.from("subcategories").select("id, name, category_id").order("display_order"),
      supabase
        .from("product_images")
        .select("image_url, alt_text, is_primary")
        .eq("product_id", id)
        .order("display_order"),
      supabase
        .from("product_attributes")
        .select("attribute_name, attribute_value")
        .eq("product_id", id),
    ]);

  if (!product) notFound();

  const boundAction = updateProduct.bind(null, id);

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Edit Product
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Update &ldquo;{product.product_name}&rdquo;.
        </p>
      </div>

      <ProductForm
        action={boundAction}
        categories={categories ?? []}
        subcategories={subcategories ?? []}
        defaultValues={product}
        defaultImages={(images ?? []).map((img) => ({
          image_url: img.image_url,
          alt_text: img.alt_text ?? "",
          is_primary: img.is_primary,
        }))}
        defaultAttributes={attributes ?? []}
        submitLabel="Save Changes"
      />
    </div>
  );
}
