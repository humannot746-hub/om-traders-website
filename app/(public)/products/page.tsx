import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getAllProducts } from "@/services/products";
import { getCategories } from "@/services/categories";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Browse Om Traders' full range of tiles, granite, marble, natural stone, quartz, sanitary ware and bath fittings.",
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([getAllProducts(), getCategories()]);

  return (
    <>
      <PageHero
        eyebrow="Our Catalogue"
        title="All Products"
        description="Explore every collection Om Traders has to offer, from flooring to bath essentials."
      />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        {products.length === 0 ? (
          <div className="rounded-card border border-dashed border-border py-16 text-center">
            <p className="text-base font-medium text-text-primary">
              Our catalogue is being updated.
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              Please check back soon or contact us for current availability.
            </p>
          </div>
        ) : (
          <ProductGrid products={products} categories={categories} />
        )}
      </div>
    </>
  );
}
