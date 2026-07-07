"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const imageSchema = z.object({
  image_url: z.string().trim().url(),
  alt_text: z.string().trim().max(200).optional().or(z.literal("")),
  is_primary: z.boolean().default(false),
});

const attributeSchema = z.object({
  attribute_name: z.string().trim().min(1).max(100),
  attribute_value: z.string().trim().min(1).max(200),
});

const productSchema = z.object({
  category_id: z.string().uuid("Select a category"),
  subcategory_id: z.string().uuid().optional().or(z.literal("")),
  product_name: z.string().trim().min(2, "Name must be at least 2 characters").max(150),
  short_description: z.string().trim().max(300).optional().or(z.literal("")),
  description: z.string().trim().max(5000).optional().or(z.literal("")),
  material: z.string().trim().max(100).optional().or(z.literal("")),
  finish: z.string().trim().max(100).optional().or(z.literal("")),
  color: z.string().trim().max(100).optional().or(z.literal("")),
  size: z.string().trim().max(100).optional().or(z.literal("")),
  thickness: z.string().trim().max(50).optional().or(z.literal("")),
  application: z.string().trim().max(150).optional().or(z.literal("")),
  availability: z.coerce.boolean().default(true),
  featured: z.coerce.boolean().default(false),
  new_arrival: z.coerce.boolean().default(false),
  popular: z.coerce.boolean().default(false),
  status: z.coerce.boolean().default(true),
  meta_title: z.string().trim().max(60).optional().or(z.literal("")),
  meta_description: z.string().trim().max(160).optional().or(z.literal("")),
  images: z.array(imageSchema).default([]),
  attributes: z.array(attributeSchema).default([]),
});

export type ProductActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

function parseProductForm(formData: FormData) {
  let images: unknown = [];
  let attributes: unknown = [];
  try {
    images = JSON.parse((formData.get("images") as string) || "[]");
    attributes = JSON.parse((formData.get("attributes") as string) || "[]");
  } catch {
    // leave as empty arrays; zod will validate the rest
  }

  return productSchema.safeParse({
    category_id: formData.get("category_id"),
    subcategory_id: formData.get("subcategory_id"),
    product_name: formData.get("product_name"),
    short_description: formData.get("short_description"),
    description: formData.get("description"),
    material: formData.get("material"),
    finish: formData.get("finish"),
    color: formData.get("color"),
    size: formData.get("size"),
    thickness: formData.get("thickness"),
    application: formData.get("application"),
    availability: formData.get("availability") === "on",
    featured: formData.get("featured") === "on",
    new_arrival: formData.get("new_arrival") === "on",
    popular: formData.get("popular") === "on",
    status: formData.get("status") === "on",
    meta_title: formData.get("meta_title"),
    meta_description: formData.get("meta_description"),
    images,
    attributes,
  });
}

export async function createProduct(
  _prevState: ProductActionState,
  formData: FormData,
): Promise<ProductActionState> {
  const parsed = parseProductForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const { images, attributes, subcategory_id, ...productFields } = parsed.data;
  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .insert({
      ...productFields,
      subcategory_id: subcategory_id || null,
      slug: "",
    })
    .select("id")
    .single();

  if (error || !product) {
    return { success: false, message: error?.message ?? "Failed to create product" };
  }

  if (images.length > 0) {
    await supabase.from("product_images").insert(
      images.map((img, index) => ({
        product_id: product.id,
        image_url: img.image_url,
        alt_text: img.alt_text || null,
        is_primary: img.is_primary,
        display_order: index,
      })),
    );
  }

  if (attributes.length > 0) {
    await supabase.from("product_attributes").insert(
      attributes.map((attr) => ({
        product_id: product.id,
        attribute_name: attr.attribute_name,
        attribute_value: attr.attribute_value,
      })),
    );
  }

  revalidatePath("/admin/products");
  return { success: true, message: "Product created successfully" };
}

export async function updateProduct(
  id: string,
  _prevState: ProductActionState,
  formData: FormData,
): Promise<ProductActionState> {
  const parsed = parseProductForm(formData);
  if (!parsed.success) {
    return { success: false, message: "Validation failed", errors: parsed.error.flatten().fieldErrors };
  }

  const { images, attributes, subcategory_id, ...productFields } = parsed.data;
  const supabase = await createClient();

  const { error } = await supabase
    .from("products")
    .update({ ...productFields, subcategory_id: subcategory_id || null })
    .eq("id", id);

  if (error) return { success: false, message: error.message };

  await supabase.from("product_images").delete().eq("product_id", id);
  if (images.length > 0) {
    await supabase.from("product_images").insert(
      images.map((img, index) => ({
        product_id: id,
        image_url: img.image_url,
        alt_text: img.alt_text || null,
        is_primary: img.is_primary,
        display_order: index,
      })),
    );
  }

  await supabase.from("product_attributes").delete().eq("product_id", id);
  if (attributes.length > 0) {
    await supabase.from("product_attributes").insert(
      attributes.map((attr) => ({
        product_id: id,
        attribute_name: attr.attribute_name,
        attribute_value: attr.attribute_value,
      })),
    );
  }

  revalidatePath("/admin/products");
  return { success: true, message: "Product updated successfully" };
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({ deleted_at: new Date().toISOString(), status: false })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/products");
}

export async function toggleProductStatus(id: string, status: boolean) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/products");
}

export async function duplicateProduct(id: string) {
  const supabase = await createClient();
  const { data: original } = await supabase.from("products").select("*").eq("id", id).single();
  if (!original) throw new Error("Product not found");

  const {
    id: _id,
    created_at: _createdAt,
    updated_at: _updatedAt,
    slug: _slug,
    ...rest
  } = original;

  const { data: copy, error } = await supabase
    .from("products")
    .insert({ ...rest, product_name: `${original.product_name} (Copy)`, slug: "" })
    .select("id")
    .single();

  if (error || !copy) throw new Error(error?.message ?? "Failed to duplicate product");

  const { data: images } = await supabase
    .from("product_images")
    .select("image_url, alt_text, is_primary, display_order")
    .eq("product_id", id);

  if (images && images.length > 0) {
    await supabase
      .from("product_images")
      .insert(images.map((img) => ({ ...img, product_id: copy.id })));
  }

  const { data: attributes } = await supabase
    .from("product_attributes")
    .select("attribute_name, attribute_value")
    .eq("product_id", id);

  if (attributes && attributes.length > 0) {
    await supabase
      .from("product_attributes")
      .insert(attributes.map((attr) => ({ ...attr, product_id: copy.id })));
  }

  revalidatePath("/admin/products");
}
