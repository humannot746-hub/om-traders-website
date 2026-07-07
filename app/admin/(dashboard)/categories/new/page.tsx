import type { Metadata } from "next";
import { CategoryForm } from "@/components/admin/categories/CategoryForm";
import { createCategory } from "@/app/admin/(dashboard)/categories/actions";

export const metadata: Metadata = { title: "Add Category | Om Traders Admin" };

export default function NewCategoryPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Add Category
        </h1>
        <p className="mt-1 text-sm text-text-secondary">Create a new product category.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <CategoryForm action={createCategory} submitLabel="Create Category" />
      </div>
    </div>
  );
}
