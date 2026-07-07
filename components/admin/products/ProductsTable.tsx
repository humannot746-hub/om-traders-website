"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Pencil, Trash2, Copy, Star } from "lucide-react";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import {
  deleteProduct,
  toggleProductStatus,
  duplicateProduct,
} from "@/app/admin/(dashboard)/products/actions";

export type ProductRow = {
  id: string;
  product_name: string;
  slug: string;
  material: string | null;
  featured: boolean;
  status: boolean;
  categories: { name: string } | { name: string }[] | null;
};

function getCategoryName(row: ProductRow) {
  if (!row.categories) return "—";
  return Array.isArray(row.categories) ? (row.categories[0]?.name ?? "—") : row.categories.name;
}

export function ProductsTable({ products }: { products: ProductRow[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.product_name.toLowerCase().includes(q));
  }, [products, query]);

  return (
    <div className="rounded-card border border-border bg-white shadow-card">
      <div className="border-b border-border p-4">
        <div className="relative max-w-sm">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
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
              <th className="px-4 py-3">Material</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-text-secondary">
                  No products found.
                </td>
              </tr>
            ) : (
              filtered.map((product) => (
                <tr key={product.id}>
                  <td className="px-4 py-3 font-medium text-text-primary">{product.product_name}</td>
                  <td className="px-4 py-3 text-text-secondary">{getCategoryName(product)}</td>
                  <td className="px-4 py-3 text-text-secondary">{product.material ?? "—"}</td>
                  <td className="px-4 py-3">
                    {product.featured && <Star size={16} className="text-accent" fill="currentColor" />}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleProductStatus(product.id, !product.status)}
                    >
                      <StatusBadge active={product.status} />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        aria-label="Duplicate product"
                        onClick={() => duplicateProduct(product.id)}
                        className="rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                      >
                        <Copy size={16} />
                      </button>
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        aria-label="Edit product"
                        className="rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                      >
                        <Pencil size={16} />
                      </Link>
                      <ConfirmDialog
                        title="Delete Product"
                        description={`Delete "${product.product_name}"? This can't be undone.`}
                        onConfirm={() => deleteProduct(product.id)}
                        trigger={
                          <button
                            type="button"
                            aria-label="Delete product"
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
