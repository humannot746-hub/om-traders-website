import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { getCategoryIcon } from "@/lib/category-icons";
import { getCategories } from "@/services/categories";

export async function Categories() {
  const categories = await getCategories();

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Our Collections"
        title="Explore Every Category"
        description="From flooring to fittings, every collection is curated to bring premium craftsmanship into your space."
      />

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <Reveal key={category.slug} delay={(index % 3) * 0.1}>
            <Link
              href={`/products/${category.slug}`}
              className="group block overflow-hidden rounded-card bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-hero"
            >
              <IconTile
                icon={getCategoryIcon(category.slug)}
                className="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="p-6">
                <h3 className="text-card-heading font-heading font-bold text-text-primary">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {category.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-secondary">
                  View Collection
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
