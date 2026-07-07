"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import {
  deleteSubcategory,
  toggleSubcategoryStatus,
} from "@/app/admin/(dashboard)/subcategories/actions";

export type SubcategoryRow = {
  id: string;
  name: string;
  slug: string;
  display_order: number;
  status: boolean;
  categories: { name: string } | { name: string }[] | null;
};

function getCategoryName(row: SubcategoryRow) {
  if (!row.categories) return "—";
  return Array.isArray(row.categories) ? (row.categories[0]?.name ?? "—") : row.categories.name;
}

export function SubcategoriesTable({ subcategories }: { subcategories: SubcategoryRow[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return subcategories;
    return subcategories.filter((s) => s.name.toLowerCase().includes(q));
  }, [subcategories, query]);

  return (
    <div className="rounded-card border border-border bg-white shadow-card">
      <div className="border-b border-border p-4">
        <div className="relative max-w-sm">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subcategories..."
            className="w-full rounded-input border border-border py-2 pl-9 pr-3 text-sm outline-none focus:border-secondary"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background-secondary text-xs uppercase tracking-wide text-text-secondary">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-text-secondary">
                  No subcategories found.
                </td>
              </tr>
            ) : (
              filtered.map((sub) => (
                <tr key={sub.id}>
                  <td className="px-4 py-3 font-medium text-text-primary">{sub.name}</td>
                  <td className="px-4 py-3 text-text-secondary">{getCategoryName(sub)}</td>
                  <td className="px-4 py-3 text-text-secondary">{sub.display_order}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSubcategoryStatus(sub.id, !sub.status)}
                    >
                      <StatusBadge active={sub.status} />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/subcategories/${sub.id}/edit`}
                        aria-label="Edit subcategory"
                        className="rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                      >
                        <Pencil size={16} />
                      </Link>
                      <ConfirmDialog
                        title="Delete Subcategory"
                        description={`Delete "${sub.name}"? This can't be undone.`}
                        onConfirm={() => deleteSubcategory(sub.id)}
                        trigger={
                          <button
                            type="button"
                            aria-label="Delete subcategory"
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
