"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Download, Eye } from "lucide-react";
import { updateEnquiryStatus } from "@/app/admin/(dashboard)/enquiries/actions";

export type EnquiryRow = {
  id: string;
  customer_name: string;
  mobile: string;
  email: string | null;
  city: string | null;
  status: string;
  created_at: string;
};

const STATUSES = ["New", "Contacted", "Quotation Sent", "Converted", "Closed"] as const;

const statusStyles: Record<string, string> = {
  New: "bg-secondary/10 text-secondary",
  Contacted: "bg-warning/10 text-warning",
  "Quotation Sent": "bg-accent/10 text-accent",
  Converted: "bg-success/10 text-success",
  Closed: "bg-text-secondary/10 text-text-secondary",
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function toCsv(rows: EnquiryRow[]) {
  const header = ["Name", "Mobile", "Email", "City", "Status", "Date"];
  const lines = rows.map((r) =>
    [r.customer_name, r.mobile, r.email ?? "", r.city ?? "", r.status, formatDate(r.created_at)]
      .map((v) => `"${v.replace(/"/g, '""')}"`)
      .join(","),
  );
  return [header.join(","), ...lines].join("\n");
}

export function EnquiriesTable({ enquiries }: { enquiries: EnquiryRow[] }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries.filter((e) => {
      const matchesStatus = statusFilter === "all" || e.status === statusFilter;
      const matchesQuery =
        !q ||
        [e.customer_name, e.mobile, e.email ?? "", e.city ?? ""].join(" ").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [enquiries, query, statusFilter]);

  function handleExport() {
    const csv = toCsv(filtered);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="rounded-card border border-border bg-white shadow-card">
      <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative max-w-sm flex-1">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, mobile, city..."
              className="w-full rounded-input border border-border py-2 pl-9 pr-3 text-sm outline-none focus:border-secondary"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-input border border-border px-3 py-2 text-sm outline-none focus:border-secondary"
          >
            <option value="all">All Statuses</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-2 rounded-button border border-border px-4 py-2 text-sm font-medium text-text-primary hover:bg-background-secondary"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background-secondary text-xs uppercase tracking-wide text-text-secondary">
            <tr>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Mobile</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-text-secondary">
                  No enquiries found.
                </td>
              </tr>
            ) : (
              filtered.map((enquiry) => (
                <tr key={enquiry.id}>
                  <td className="px-4 py-3 font-medium text-text-primary">
                    {enquiry.customer_name}
                  </td>
                  <td className="px-4 py-3 text-text-secondary">{enquiry.mobile}</td>
                  <td className="px-4 py-3 text-text-secondary">{enquiry.city ?? "—"}</td>
                  <td className="px-4 py-3 text-text-secondary">
                    {formatDate(enquiry.created_at)}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={enquiry.status}
                      onChange={(e) =>
                        updateEnquiryStatus(
                          enquiry.id,
                          e.target.value as (typeof STATUSES)[number],
                        )
                      }
                      className={`rounded-full border-0 px-3 py-1 text-xs font-medium outline-none ${statusStyles[enquiry.status]}`}
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/enquiries/${enquiry.id}`}
                      aria-label="View enquiry"
                      className="inline-flex rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                    >
                      <Eye size={16} />
                    </Link>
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
