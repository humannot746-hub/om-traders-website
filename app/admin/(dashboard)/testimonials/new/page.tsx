import type { Metadata } from "next";
import { TestimonialForm } from "@/components/admin/testimonials/TestimonialForm";
import { createTestimonial } from "@/app/admin/(dashboard)/testimonials/actions";

export const metadata: Metadata = { title: "Add Testimonial | Om Traders Admin" };

export default function NewTestimonialPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Add Testimonial
        </h1>
        <p className="mt-1 text-sm text-text-secondary">Add a new customer testimonial.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <TestimonialForm action={createTestimonial} submitLabel="Create Testimonial" />
      </div>
    </div>
  );
}
