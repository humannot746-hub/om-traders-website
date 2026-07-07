import type { Metadata } from "next";
import { FaqForm } from "@/components/admin/faqs/FaqForm";
import { createFaq } from "@/app/admin/(dashboard)/faqs/actions";

export const metadata: Metadata = { title: "Add FAQ | Om Traders Admin" };

export default function NewFaqPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">Add FAQ</h1>
        <p className="mt-1 text-sm text-text-secondary">Create a new frequently asked question.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <FaqForm action={createFaq} submitLabel="Create FAQ" />
      </div>
    </div>
  );
}
