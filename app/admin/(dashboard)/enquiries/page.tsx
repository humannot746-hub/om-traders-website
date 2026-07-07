import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { EnquiriesTable } from "@/components/admin/enquiries/EnquiriesTable";

export const metadata: Metadata = { title: "Enquiries | Om Traders Admin" };

export default async function AdminEnquiriesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("enquiries")
    .select("id, customer_name, mobile, email, city, status, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">Enquiries</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Track and respond to customer enquiries and quote requests.
        </p>
      </div>

      <EnquiriesTable enquiries={data ?? []} />
    </div>
  );
}
