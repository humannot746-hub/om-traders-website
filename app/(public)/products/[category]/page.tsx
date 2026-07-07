import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getCategoryBySlug } from "@/services/categories";
import { getProductsByCategorySlug } from "@/services/products";

type PageProps = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);
  if (!category) return {};

  return {
    title: `${category.name} | Om Traders`,
    description: `${category.description} Visit Om Traders in Anand, Gujarat or request a quote online.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const products = await getProductsByCategorySlug(categorySlug);

  return (
    <>
      <PageHero eyebrow="Collection" title={category.name} description={category.description} />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: category.name },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        {products.length === 0 ? (
          <div className="rounded-card border border-dashed border-border py-16 text-center">
            <p className="text-base font-medium text-text-primary">
              New arrivals coming soon to this collection.
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              Contact us and our team will help with current availability.
            </p>
          </div>
        ) : (
          <ProductGrid products={products} showCategoryFilter={false} />
        )}
      </div>
    </>
  );
}
