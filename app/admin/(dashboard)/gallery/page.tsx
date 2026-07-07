import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { GalleryTable } from "@/components/admin/gallery/GalleryTable";

export const metadata: Metadata = { title: "Gallery | Om Traders Admin" };

export default async function AdminGalleryPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("gallery")
    .select("id, title, location, featured, display_order, status")
    .is("deleted_at", null)
    .order("display_order", { ascending: true });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-heading font-heading font-bold text-text-primary">Gallery</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage completed project photos shown on the website.
          </p>
        </div>
        <Button href="/admin/gallery/new">
          <Plus size={16} />
          Add Gallery Item
        </Button>
      </div>

      <GalleryTable items={data ?? []} />
    </div>
  );
}
