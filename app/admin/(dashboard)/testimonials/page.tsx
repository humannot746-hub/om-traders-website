import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { TestimonialsTable } from "@/components/admin/testimonials/TestimonialsTable";

export const metadata: Metadata = { title: "Testimonials | Om Traders Admin" };

export default async function AdminTestimonialsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("testimonials")
    .select("id, customer_name, city, rating, status")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-heading font-heading font-bold text-text-primary">
            Testimonials
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Approve, reject and manage customer testimonials.
          </p>
        </div>
        <Button href="/admin/testimonials/new">
          <Plus size={16} />
          Add Testimonial
        </Button>
      </div>

      <TestimonialsTable testimonials={data ?? []} />
    </div>
  );
}
