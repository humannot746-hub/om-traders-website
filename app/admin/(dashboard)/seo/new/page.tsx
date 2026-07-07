import type { Metadata } from "next";
import { SeoPageForm } from "@/components/admin/seo/SeoPageForm";
import { createSeoPage } from "@/app/admin/(dashboard)/seo/actions";

export const metadata: Metadata = { title: "Add SEO Entry | Om Traders Admin" };

export default function NewSeoPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Add SEO Entry
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Create a meta title/description override for a specific page.
        </p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <SeoPageForm action={createSeoPage} submitLabel="Create Entry" />
      </div>
    </div>
  );
}
