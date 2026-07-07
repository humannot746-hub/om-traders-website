"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Plus, Trash2, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ImageUpload } from "@/components/admin/ImageUpload";
import type { ProductActionState } from "@/app/admin/(dashboard)/products/actions";

type CategoryOption = { id: string; name: string };
type SubcategoryOption = { id: string; name: string; category_id: string };
type ImageRow = { image_url: string; alt_text: string; is_primary: boolean };
type AttributeRow = { attribute_name: string; attribute_value: string };

type ProductFormProps = {
  action: (state: ProductActionState, formData: FormData) => Promise<ProductActionState>;
  categories: CategoryOption[];
  subcategories: SubcategoryOption[];
  defaultValues?: {
    category_id: string;
    subcategory_id: string | null;
    product_name: string;
    short_description: string | null;
    description: string | null;
    material: string | null;
    finish: string | null;
    color: string | null;
    size: string | null;
    thickness: string | null;
    application: string | null;
    availability: boolean;
    featured: boolean;
    new_arrival: boolean;
    popular: boolean;
    status: boolean;
    meta_title: string | null;
    meta_description: string | null;
  };
  defaultImages?: ImageRow[];
  defaultAttributes?: AttributeRow[];
  submitLabel: string;
};

const initialState: ProductActionState = { success: false, message: "" };

function Field({
  label,
  name,
  defaultValue,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-text-primary">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type="text"
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
      />
    </div>
  );
}

export function ProductForm({
  action,
  categories,
  subcategories,
  defaultValues,
  defaultImages = [],
  defaultAttributes = [],
  submitLabel,
}: ProductFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [categoryId, setCategoryId] = useState(defaultValues?.category_id ?? "");
  const [images, setImages] = useState<ImageRow[]>(
    defaultImages.length > 0 ? defaultImages : [{ image_url: "", alt_text: "", is_primary: true }],
  );
  const [attributes, setAttributes] = useState<AttributeRow[]>(defaultAttributes);

  useEffect(() => {
    if (state.success) {
      router.push("/admin/products");
      router.refresh();
    }
  }, [state.success, router]);

  const filteredSubcategories = subcategories.filter((s) => s.category_id === categoryId);

  return (
    <form action={formAction} className="space-y-8">
      {state.message && !state.success && (
        <div className="rounded-input border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {state.message}
        </div>
      )}

      <section className="space-y-5 rounded-card border border-border bg-white p-6 shadow-card">
        <h2 className="text-card-heading font-heading font-bold text-text-primary">
          Basic Information
        </h2>

        <div>
          <label htmlFor="product_name" className="mb-1.5 block text-sm font-medium text-text-primary">
            Product Name
          </label>
          <input
            id="product_name"
            name="product_name"
            type="text"
            defaultValue={defaultValues?.product_name}
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          />
          {state.errors?.product_name && (
            <p className="mt-1.5 text-xs text-danger">{state.errors.product_name[0]}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="category_id" className="mb-1.5 block text-sm font-medium text-text-primary">
              Category
            </label>
            <select
              id="category_id"
              name="category_id"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
            >
              <option value="" disabled>
                Select a category
              </option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {state.errors?.category_id && (
              <p className="mt-1.5 text-xs text-danger">{state.errors.category_id[0]}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="subcategory_id"
              className="mb-1.5 block text-sm font-medium text-text-primary"
            >
              Subcategory (Optional)
            </label>
            <select
              id="subcategory_id"
              name="subcategory_id"
              defaultValue={defaultValues?.subcategory_id ?? ""}
              className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
            >
              <option value="">None</option>
              {filteredSubcategories.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="short_description"
            className="mb-1.5 block text-sm font-medium text-text-primary"
          >
            Short Description
          </label>
          <input
            id="short_description"
            name="short_description"
            type="text"
            defaultValue={defaultValues?.short_description ?? ""}
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          />
        </div>

        <div>
          <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-text-primary">
            Full Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={defaultValues?.description ?? ""}
            className="w-full resize-none rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          />
        </div>
      </section>

      <section className="space-y-5 rounded-card border border-border bg-white p-6 shadow-card">
        <h2 className="text-card-heading font-heading font-bold text-text-primary">
          Specifications
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <Field label="Material" name="material" defaultValue={defaultValues?.material} />
          <Field label="Finish" name="finish" defaultValue={defaultValues?.finish} />
          <Field label="Colour" name="color" defaultValue={defaultValues?.color} />
          <Field label="Size" name="size" defaultValue={defaultValues?.size} />
          <Field label="Thickness" name="thickness" defaultValue={defaultValues?.thickness} />
          <Field label="Application" name="application" defaultValue={defaultValues?.application} />
        </div>
      </section>

      <section className="space-y-4 rounded-card border border-border bg-white p-6 shadow-card">
        <div className="flex items-center justify-between">
          <h2 className="text-card-heading font-heading font-bold text-text-primary">
            Product Images
          </h2>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => setImages([...images, { image_url: "", alt_text: "", is_primary: false }])}
          >
            <Plus size={16} />
            Add Image
          </Button>
        </div>
        <div className="space-y-4">
          {images.map((image, index) => (
            <div key={index} className="rounded-input border border-border p-3">
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <ImageUpload
                    bucket="products"
                    value={image.image_url}
                    onChange={(url) => {
                      const next = [...images];
                      next[index] = { ...next[index], image_url: url };
                      setImages(next);
                    }}
                    label=""
                  />
                </div>
                <button
                  type="button"
                  aria-label="Set as primary"
                  onClick={() =>
                    setImages(images.map((img, i) => ({ ...img, is_primary: i === index })))
                  }
                  className={image.is_primary ? "mt-2 text-accent" : "mt-2 text-text-secondary"}
                >
                  <Star size={18} fill={image.is_primary ? "currentColor" : "none"} />
                </button>
                <button
                  type="button"
                  aria-label="Remove image"
                  onClick={() => setImages(images.filter((_, i) => i !== index))}
                  className="mt-2 text-text-secondary hover:text-danger"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <input
                type="text"
                value={image.alt_text}
                onChange={(e) => {
                  const next = [...images];
                  next[index] = { ...next[index], alt_text: e.target.value };
                  setImages(next);
                }}
                placeholder="Alt text (for accessibility & SEO)"
                className="mt-3 w-full rounded-input border border-border px-3 py-2 text-sm outline-none focus:border-secondary"
              />
            </div>
          ))}
        </div>
        <input type="hidden" name="images" value={JSON.stringify(images.filter((i) => i.image_url))} />
      </section>

      <section className="space-y-4 rounded-card border border-border bg-white p-6 shadow-card">
        <div className="flex items-center justify-between">
          <h2 className="text-card-heading font-heading font-bold text-text-primary">
            Additional Attributes
          </h2>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => setAttributes([...attributes, { attribute_name: "", attribute_value: "" }])}
          >
            <Plus size={16} />
            Add Attribute
          </Button>
        </div>
        <div className="space-y-3">
          {attributes.map((attribute, index) => (
            <div key={index} className="flex items-center gap-3">
              <input
                type="text"
                value={attribute.attribute_name}
                onChange={(e) => {
                  const next = [...attributes];
                  next[index] = { ...next[index], attribute_name: e.target.value };
                  setAttributes(next);
                }}
                placeholder="Attribute name (e.g. Water Resistance)"
                className="flex-1 rounded-input border border-border px-3 py-2 text-sm outline-none focus:border-secondary"
              />
              <input
                type="text"
                value={attribute.attribute_value}
                onChange={(e) => {
                  const next = [...attributes];
                  next[index] = { ...next[index], attribute_value: e.target.value };
                  setAttributes(next);
                }}
                placeholder="Value"
                className="flex-1 rounded-input border border-border px-3 py-2 text-sm outline-none focus:border-secondary"
              />
              <button
                type="button"
                aria-label="Remove attribute"
                onClick={() => setAttributes(attributes.filter((_, i) => i !== index))}
                className="text-text-secondary hover:text-danger"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
        <input
          type="hidden"
          name="attributes"
          value={JSON.stringify(attributes.filter((a) => a.attribute_name && a.attribute_value))}
        />
      </section>

      <section className="space-y-5 rounded-card border border-border bg-white p-6 shadow-card">
        <h2 className="text-card-heading font-heading font-bold text-text-primary">Flags & SEO</h2>
        <div className="flex flex-wrap gap-6">
          {[
            ["availability", "Available", defaultValues?.availability ?? true],
            ["featured", "Featured", defaultValues?.featured ?? false],
            ["new_arrival", "New Arrival", defaultValues?.new_arrival ?? false],
            ["popular", "Popular", defaultValues?.popular ?? false],
            ["status", "Active", defaultValues?.status ?? true],
          ].map(([name, label, checked]) => (
            <label key={name as string} className="flex items-center gap-2 text-sm text-text-primary">
              <input
                type="checkbox"
                name={name as string}
                defaultChecked={checked as boolean}
                className="rounded border-border"
              />
              {label as string}
            </label>
          ))}
        </div>
        <Field label="Meta Title" name="meta_title" defaultValue={defaultValues?.meta_title} />
        <Field
          label="Meta Description"
          name="meta_description"
          defaultValue={defaultValues?.meta_description}
        />
      </section>

      <div className="flex gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          {submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={() => router.push("/admin/products")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
