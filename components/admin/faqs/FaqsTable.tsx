"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { deleteFaq, toggleFaqStatus } from "@/app/admin/(dashboard)/faqs/actions";

export type FaqRow = {
  id: string;
  question: string;
  category: string | null;
  display_order: number;
  status: boolean;
};

export function FaqsTable({ faqs }: { faqs: FaqRow[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqs;
    return faqs.filter((f) => f.question.toLowerCase().includes(q));
  }, [faqs, query]);

  return (
    <div className="rounded-card border border-border bg-white shadow-card">
      <div className="border-b border-border p-4">
        <div className="relative max-w-sm">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search FAQs..."
            className="w-full rounded-input border border-border py-2 pl-9 pr-3 text-sm outline-none focus:border-secondary"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background-secondary text-xs uppercase tracking-wide text-text-secondary">
            <tr>
              <th className="px-4 py-3">Question</th>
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
                  No FAQs found.
                </td>
              </tr>
            ) : (
              filtered.map((faq) => (
                <tr key={faq.id}>
                  <td className="max-w-md px-4 py-3 font-medium text-text-primary">
                    {faq.question}
                  </td>
                  <td className="px-4 py-3 text-text-secondary">{faq.category ?? "—"}</td>
                  <td className="px-4 py-3 text-text-secondary">{faq.display_order}</td>
                  <td className="px-4 py-3">
                    <button type="button" onClick={() => toggleFaqStatus(faq.id, !faq.status)}>
                      <StatusBadge active={faq.status} />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/faqs/${faq.id}/edit`}
                        aria-label="Edit FAQ"
                        className="rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                      >
                        <Pencil size={16} />
                      </Link>
                      <ConfirmDialog
                        title="Delete FAQ"
                        description="Are you sure you want to delete this FAQ? This can't be undone."
                        onConfirm={() => deleteFaq(faq.id)}
                        trigger={
                          <button
                            type="button"
                            aria-label="Delete FAQ"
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
