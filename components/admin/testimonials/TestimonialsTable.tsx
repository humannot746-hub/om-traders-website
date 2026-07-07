"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Pencil, Trash2, Check, X, Star } from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import {
  deleteTestimonial,
  setTestimonialStatus,
} from "@/app/admin/(dashboard)/testimonials/actions";

export type TestimonialRow = {
  id: string;
  customer_name: string;
  city: string | null;
  rating: number;
  status: string;
};

const statusStyles: Record<string, string> = {
  Approved: "bg-success/10 text-success",
  Pending: "bg-warning/10 text-warning",
  Rejected: "bg-danger/10 text-danger",
};

export function TestimonialsTable({ testimonials }: { testimonials: TestimonialRow[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return testimonials;
    return testimonials.filter((t) => t.customer_name.toLowerCase().includes(q));
  }, [testimonials, query]);

  return (
    <div className="rounded-card border border-border bg-white shadow-card">
      <div className="border-b border-border p-4">
        <div className="relative max-w-sm">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search testimonials..."
            className="w-full rounded-input border border-border py-2 pl-9 pr-3 text-sm outline-none focus:border-secondary"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background-secondary text-xs uppercase tracking-wide text-text-secondary">
            <tr>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Rating</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-text-secondary">
                  No testimonials found.
                </td>
              </tr>
            ) : (
              filtered.map((testimonial) => (
                <tr key={testimonial.id}>
                  <td className="px-4 py-3 font-medium text-text-primary">
                    {testimonial.customer_name}
                  </td>
                  <td className="px-4 py-3 text-text-secondary">{testimonial.city ?? "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-accent">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[testimonial.status]}`}
                    >
                      {testimonial.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {testimonial.status !== "Approved" && (
                        <button
                          type="button"
                          aria-label="Approve"
                          onClick={() => setTestimonialStatus(testimonial.id, "Approved")}
                          className="rounded-button p-2 text-text-secondary hover:bg-success/10 hover:text-success"
                        >
                          <Check size={16} />
                        </button>
                      )}
                      {testimonial.status !== "Rejected" && (
                        <button
                          type="button"
                          aria-label="Reject"
                          onClick={() => setTestimonialStatus(testimonial.id, "Rejected")}
                          className="rounded-button p-2 text-text-secondary hover:bg-danger/10 hover:text-danger"
                        >
                          <X size={16} />
                        </button>
                      )}
                      <Link
                        href={`/admin/testimonials/${testimonial.id}/edit`}
                        aria-label="Edit testimonial"
                        className="rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                      >
                        <Pencil size={16} />
                      </Link>
                      <ConfirmDialog
                        title="Delete Testimonial"
                        description={`Delete the testimonial from "${testimonial.customer_name}"? This can't be undone.`}
                        onConfirm={() => deleteTestimonial(testimonial.id)}
                        trigger={
                          <button
                            type="button"
                            aria-label="Delete testimonial"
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
