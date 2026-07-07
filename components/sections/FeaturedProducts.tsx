import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/Button";
import { getFeaturedProducts } from "@/services/products";

export async function FeaturedProducts() {
  const featuredProducts = await getFeaturedProducts();

  if (featuredProducts.length === 0) return null;

  return (
    <section className="bg-background-secondary py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Handpicked"
          title="Featured Products"
          description="A glimpse of the premium finishes our customers choose most."
        />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 4) * 0.1}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/products" variant="secondary" size="lg">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
