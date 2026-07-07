"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Pencil, Trash2, Star } from "lucide-react";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { deleteGalleryItem, toggleGalleryStatus } from "@/app/admin/(dashboard)/gallery/actions";

export type GalleryItemRow = {
  id: string;
  title: string;
  location: string | null;
  featured: boolean;
  display_order: number;
  status: boolean;
};

export function GalleryTable({ items }: { items: GalleryItemRow[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => i.title.toLowerCase().includes(q));
  }, [items, query]);

  return (
    <div className="rounded-card border border-border bg-white shadow-card">
      <div className="border-b border-border p-4">
        <div className="relative max-w-sm">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search gallery..."
            className="w-full rounded-input border border-border py-2 pl-9 pr-3 text-sm outline-none focus:border-secondary"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background-secondary text-xs uppercase tracking-wide text-text-secondary">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-text-secondary">
                  No gallery items found.
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3 font-medium text-text-primary">{item.title}</td>
                  <td className="px-4 py-3 text-text-secondary">{item.location ?? "—"}</td>
                  <td className="px-4 py-3">
                    {item.featured && <Star size={16} className="text-accent" fill="currentColor" />}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleGalleryStatus(item.id, !item.status)}
                    >
                      <StatusBadge active={item.status} />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/gallery/${item.id}/edit`}
                        aria-label="Edit gallery item"
                        className="rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                      >
                        <Pencil size={16} />
                      </Link>
                      <ConfirmDialog
                        title="Delete Gallery Item"
                        description={`Delete "${item.title}"? This can't be undone.`}
                        onConfirm={() => deleteGalleryItem(item.id)}
                        trigger={
                          <button
                            type="button"
                            aria-label="Delete gallery item"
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
