import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TestimonialForm } from "@/components/admin/testimonials/TestimonialForm";
import { updateTestimonial } from "@/app/admin/(dashboard)/testimonials/actions";

export const metadata: Metadata = { title: "Edit Testimonial | Om Traders Admin" };

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: testimonial } = await supabase
    .from("testimonials")
    .select("id, customer_name, city, review, rating, photo_url, status")
    .eq("id", id)
    .single();

  if (!testimonial) notFound();

  const boundAction = updateTestimonial.bind(null, id);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Edit Testimonial
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Update the testimonial from &ldquo;{testimonial.customer_name}&rdquo;.
        </p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <TestimonialForm
          action={boundAction}
          defaultValues={testimonial}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}
