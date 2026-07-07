"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Pencil, Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { deleteSeoPage } from "@/app/admin/(dashboard)/seo/actions";

export type SeoPageRow = {
  id: string;
  page_path: string;
  meta_title: string | null;
};

export function SeoPagesTable({ pages }: { pages: SeoPageRow[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pages;
    return pages.filter((p) => p.page_path.toLowerCase().includes(q));
  }, [pages, query]);

  return (
    <div className="rounded-card border border-border bg-white shadow-card">
      <div className="border-b border-border p-4">
        <div className="relative max-w-sm">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by page path..."
            className="w-full rounded-input border border-border py-2 pl-9 pr-3 text-sm outline-none focus:border-secondary"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background-secondary text-xs uppercase tracking-wide text-text-secondary">
            <tr>
              <th className="px-4 py-3">Page Path</th>
              <th className="px-4 py-3">Meta Title</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-10 text-center text-text-secondary">
                  No SEO entries found.
                </td>
              </tr>
            ) : (
              filtered.map((page) => (
                <tr key={page.id}>
                  <td className="px-4 py-3 font-medium text-text-primary">{page.page_path}</td>
                  <td className="px-4 py-3 text-text-secondary">{page.meta_title ?? "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/seo/${page.id}/edit`}
                        aria-label="Edit SEO entry"
                        className="rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                      >
                        <Pencil size={16} />
                      </Link>
                      <ConfirmDialog
                        title="Delete SEO Entry"
                        description={`Delete the SEO entry for "${page.page_path}"?`}
                        onConfirm={() => deleteSeoPage(page.id)}
                        trigger={
                          <button
                            type="button"
                            aria-label="Delete SEO entry"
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
