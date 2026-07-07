import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { IconTile } from "@/components/ui/IconTile";
import { ProductCard } from "@/components/ui/ProductCard";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Button } from "@/components/ui/Button";
import { getCategoryIcon } from "@/lib/category-icons";
import { getProductBySlug, getRelatedProducts } from "@/services/products";
import { getSiteSettings } from "@/services/settings";

type PageProps = { params: Promise<{ category: string; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const product = await getProductBySlug(category, slug);
  if (!product) return {};

  return {
    title: `${product.name} | ${product.categoryName}`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { category, slug } = await params;
  const product = await getProductBySlug(category, slug);
  if (!product) notFound();

  const [related, settings] = await Promise.all([
    getRelatedProducts(product),
    getSiteSettings(),
  ]);

  const Icon = getCategoryIcon(product.categorySlug);
  const whatsappMessage = encodeURIComponent(
    `Hi Om Traders, I'm interested in ${product.name}. Could you share more details?`,
  );

  const specs: [string, string][] = [
    ["Material", product.material],
    ["Finish", product.finish],
    ["Colour", product.color],
    ["Size", product.size],
    ["Thickness", product.thickness],
    ["Application", product.application],
  ];

  const gallery = product.images.length > 0 ? product.images : null;

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.categoryName, href: `/products/${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            {gallery ? (
              <>
                <div className="relative aspect-square overflow-hidden rounded-image">
                  <Image
                    src={gallery[0].url}
                    alt={gallery[0].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                </div>
                {gallery.length > 1 && (
                  <div className="mt-4 grid grid-cols-4 gap-4">
                    {gallery.slice(1, 5).map((img) => (
                      <div
                        key={img.url}
                        className="relative aspect-square overflow-hidden rounded-image"
                      >
                        <Image src={img.url} alt={img.alt} fill sizes="120px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                <IconTile icon={Icon} className="aspect-square" iconClassName="!size-24" />
                <div className="mt-4 grid grid-cols-4 gap-4">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <IconTile key={index} icon={Icon} className="aspect-square" iconClassName="!size-8" />
                  ))}
                </div>
              </>
            )}
          </div>

          <div>
            <span className="text-caption font-semibold uppercase tracking-wider text-secondary">
              {product.categoryName}
            </span>
            <h1 className="mt-1 text-page-heading font-heading font-bold text-text-primary">
              {product.name}
            </h1>
            <p className="mt-4 text-body text-text-secondary">{product.description}</p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 rounded-card border border-border bg-background-secondary p-6">
              {specs
                .filter(([, value]) => value && value !== "-")
                .map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs uppercase tracking-wide text-text-secondary">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-text-primary">{value}</dd>
                  </div>
                ))}
            </dl>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                href={`https://wa.me/${settings.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="flex-1"
              >
                <MessageCircle size={18} />
                Enquire on WhatsApp
              </Button>
              <Button href="#enquire" variant="secondary" size="lg" className="flex-1">
                Request Quote
              </Button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-24">
            <h2 className="text-section-heading font-heading font-bold text-text-primary">
              Related Products
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        )}

        <div id="enquire" className="mx-auto mt-24 max-w-2xl scroll-mt-24">
          <h2 className="text-center text-section-heading font-heading font-bold text-text-primary">
            Request a Quote for This Product
          </h2>
          <div className="mt-8 rounded-card border border-border bg-white p-8 shadow-card">
            <EnquiryForm productId={product.id} productName={product.name} />
          </div>
        </div>
      </div>
    </>
  );
}
