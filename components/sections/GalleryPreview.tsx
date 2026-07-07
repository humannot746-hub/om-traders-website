import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryCard } from "@/components/ui/GalleryCard";
import { Button } from "@/components/ui/Button";
import { getFeaturedGalleryItems } from "@/services/gallery";

export async function GalleryPreview() {
  const galleryPreview = await getFeaturedGalleryItems(4);

  if (galleryPreview.length === 0) return null;

  return (
    <section className="bg-background-secondary py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title="Completed Projects & Installations"
          description="A look at real spaces transformed with Om Traders materials."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {galleryPreview.map((item, index) => (
            <Reveal key={item.id} delay={(index % 4) * 0.1}>
              <GalleryCard item={{ ...item, imageUrl: item.imageUrl }} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/gallery" variant="secondary" size="lg">
            View Full Gallery
          </Button>
        </div>
      </div>
    </section>
  );
}
