import { Crown, Gem as GemIcon, House } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const collections = [
  {
    icon: Crown,
    name: "Om Traders Signature Collection",
    description: "Our finest tiles, marble and granite for landmark projects.",
  },
  {
    icon: GemIcon,
    name: "Om Traders Elite Collection",
    description: "Premium finishes designed for architects and interior studios.",
  },
  {
    icon: House,
    name: "Om Traders Home Collection",
    description: "Everyday luxury materials curated for modern households.",
  },
];

export function BrandsCollection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Om Traders Collections"
        title="Every Product, One Trusted Name"
        description="Every material we offer carries the Om Traders promise of quality — organised into curated collections for every need."
      />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {collections.map((collection, index) => (
          <Reveal key={collection.name} delay={index * 0.1}>
            <div className="flex h-full flex-col items-center rounded-card bg-gradient-to-br from-primary to-secondary p-10 text-center text-white shadow-card">
              <collection.icon size={40} className="text-accent" strokeWidth={1.5} />
              <h3 className="mt-5 text-card-heading font-heading font-bold">
                {collection.name}
              </h3>
              <p className="mt-3 text-sm text-white/75">{collection.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
