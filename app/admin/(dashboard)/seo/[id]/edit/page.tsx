import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SeoPageForm } from "@/components/admin/seo/SeoPageForm";
import { updateSeoPage } from "@/app/admin/(dashboard)/seo/actions";

export const metadata: Metadata = { title: "Edit SEO Entry | Om Traders Admin" };

export default async function EditSeoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: page } = await supabase
    .from("seo_pages")
    .select("id, page_path, meta_title, meta_description, canonical_url, og_image_url")
    .eq("id", id)
    .single();

  if (!page) notFound();

  const boundAction = updateSeoPage.bind(null, id);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Edit SEO Entry
        </h1>
        <p className="mt-1 text-sm text-text-secondary">Update &ldquo;{page.page_path}&rdquo;.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <SeoPageForm action={boundAction} defaultValues={page} submitLabel="Save Changes" />
      </div>
    </div>
  );
}
