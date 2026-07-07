import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { GalleryMasonry } from "@/components/gallery/GalleryMasonry";
import { getGalleryItems } from "@/services/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse completed installations and showroom projects by Om Traders across Anand, Nadiad, Kheda, Ahmedabad and Vadodara.",
};

export default async function GalleryPage() {
  const galleryItems = await getGalleryItems();

  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Project Gallery"
        description="A curated look at real installations completed with Om Traders materials."
      />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Gallery" }]} />
      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        {galleryItems.length === 0 ? (
          <div className="rounded-card border border-dashed border-border py-16 text-center">
            <p className="text-base font-medium text-text-primary">
              Our project gallery is being updated.
            </p>
            <p className="mt-1 text-sm text-text-secondary">Please check back soon.</p>
          </div>
        ) : (
          <GalleryMasonry items={galleryItems} />
        )}
      </div>
    </>
  );
}
