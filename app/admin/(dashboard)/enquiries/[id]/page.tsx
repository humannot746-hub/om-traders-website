import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Phone, Mail, MapPin, Calendar, Package } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { updateEnquiryNotes } from "@/app/admin/(dashboard)/enquiries/actions";
import { EnquiryNotesForm } from "@/components/admin/enquiries/EnquiryNotesForm";
import { AssignSelect } from "@/components/admin/enquiries/AssignSelect";

export const metadata: Metadata = { title: "Enquiry Details | Om Traders Admin" };

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function EnquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: enquiry }, { data: users }] = await Promise.all([
    supabase
      .from("enquiries")
      .select(
        "id, customer_name, mobile, email, city, project_type, message, status, notes, assigned_to, created_at, products(product_name)",
      )
      .eq("id", id)
      .single(),
    supabase.from("users").select("id, full_name").eq("status", true),
  ]);

  if (!enquiry) notFound();

  const boundNotesAction = updateEnquiryNotes.bind(null, id);
  const product = Array.isArray(enquiry.products) ? enquiry.products[0] : enquiry.products;

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        href="/admin/enquiries"
        className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:underline"
      >
        <ArrowLeft size={16} />
        Back to Enquiries
      </Link>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-card-heading font-heading font-bold text-text-primary">
              {enquiry.customer_name}
            </h1>
            <p className="mt-1 text-sm text-text-secondary">{enquiry.status}</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 text-sm">
            <Phone size={16} className="text-secondary" />
            <a href={`tel:${enquiry.mobile}`} className="text-text-primary hover:underline">
              {enquiry.mobile}
            </a>
          </div>
          {enquiry.email && (
            <div className="flex items-center gap-3 text-sm">
              <Mail size={16} className="text-secondary" />
              <a href={`mailto:${enquiry.email}`} className="text-text-primary hover:underline">
                {enquiry.email}
              </a>
            </div>
          )}
          {enquiry.city && (
            <div className="flex items-center gap-3 text-sm">
              <MapPin size={16} className="text-secondary" />
              <span className="text-text-primary">{enquiry.city}</span>
            </div>
          )}
          <div className="flex items-center gap-3 text-sm">
            <Calendar size={16} className="text-secondary" />
            <span className="text-text-primary">{formatDate(enquiry.created_at)}</span>
          </div>
          {product && (
            <div className="flex items-center gap-3 text-sm">
              <Package size={16} className="text-secondary" />
              <span className="text-text-primary">{product.product_name}</span>
            </div>
          )}
        </dl>

        {enquiry.message && (
          <div className="mt-6 rounded-input bg-background-secondary p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
              Message
            </p>
            <p className="mt-1 text-sm text-text-primary">{enquiry.message}</p>
          </div>
        )}

        <div className="mt-6">
          <label className="mb-1.5 block text-sm font-medium text-text-primary">
            Assigned To
          </label>
          <AssignSelect
            enquiryId={enquiry.id}
            currentAssignee={enquiry.assigned_to}
            users={users ?? []}
          />
        </div>

        <div className="mt-6">
          <label className="mb-1.5 block text-sm font-medium text-text-primary">
            Internal Notes
          </label>
          <EnquiryNotesForm action={boundNotesAction} defaultNotes={enquiry.notes} />
        </div>
      </div>
    </div>
  );
}
