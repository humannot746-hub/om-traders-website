"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { deleteCategory, toggleCategoryStatus } from "@/app/admin/(dashboard)/categories/actions";

export type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  display_order: number;
  status: boolean;
};

export function CategoriesTable({ categories }: { categories: CategoryRow[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c) => c.name.toLowerCase().includes(q));
  }, [categories, query]);

  return (
    <div className="rounded-card border border-border bg-white shadow-card">
      <div className="border-b border-border p-4">
        <div className="relative max-w-sm">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search categories..."
            className="w-full rounded-input border border-border py-2 pl-9 pr-3 text-sm outline-none focus:border-secondary"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background-secondary text-xs uppercase tracking-wide text-text-secondary">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-text-secondary">
                  No categories found.
                </td>
              </tr>
            ) : (
              filtered.map((category) => (
                <tr key={category.id}>
                  <td className="px-4 py-3 font-medium text-text-primary">{category.name}</td>
                  <td className="px-4 py-3 text-text-secondary">{category.slug}</td>
                  <td className="px-4 py-3 text-text-secondary">{category.display_order}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleCategoryStatus(category.id, !category.status)}
                    >
                      <StatusBadge active={category.status} />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/categories/${category.id}/edit`}
                        aria-label="Edit category"
                        className="rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                      >
                        <Pencil size={16} />
                      </Link>
                      <ConfirmDialog
                        title="Delete Category"
                        description={`Are you sure you want to delete "${category.name}"? This can't be undone.`}
                        onConfirm={() => deleteCategory(category.id)}
                        trigger={
                          <button
                            type="button"
                            aria-label="Delete category"
                            className="rounded-button p-2 text-text-secondary hover:bg-danger/10 hover:text-danger"
                          >
                            <Trash2 size={16} />
                          </button>
                        }
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
