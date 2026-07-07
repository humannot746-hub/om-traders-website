import type { Metadata } from "next";
import { GalleryForm } from "@/components/admin/gallery/GalleryForm";
import { createGalleryItem } from "@/app/admin/(dashboard)/gallery/actions";

export const metadata: Metadata = { title: "Add Gallery Item | Om Traders Admin" };

export default function NewGalleryItemPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Add Gallery Item
        </h1>
        <p className="mt-1 text-sm text-text-secondary">Add a new completed project photo.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <GalleryForm action={createGalleryItem} submitLabel="Create Gallery Item" />
      </div>
    </div>
  );
}
