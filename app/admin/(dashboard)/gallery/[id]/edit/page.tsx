import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { GalleryForm } from "@/components/admin/gallery/GalleryForm";
import { updateGalleryItem } from "@/app/admin/(dashboard)/gallery/actions";

export const metadata: Metadata = { title: "Edit Gallery Item | Om Traders Admin" };

export default async function EditGalleryItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: item } = await supabase
    .from("gallery")
    .select("id, title, location, description, image_url, featured, display_order, status")
    .eq("id", id)
    .single();

  if (!item) notFound();

  const boundAction = updateGalleryItem.bind(null, id);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Edit Gallery Item
        </h1>
        <p className="mt-1 text-sm text-text-secondary">Update &ldquo;{item.title}&rdquo;.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <GalleryForm action={boundAction} defaultValues={item} submitLabel="Save Changes" />
      </div>
    </div>
  );
}
