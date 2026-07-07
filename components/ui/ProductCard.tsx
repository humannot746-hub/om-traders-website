import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import { IconTile } from "@/components/ui/IconTile";
import { Button } from "@/components/ui/Button";
import { getCategoryIcon } from "@/lib/category-icons";
import type { Product } from "@/services/products";

export function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.categorySlug}/${product.slug}`;
  const primaryImage = product.images.find((img) => img.isPrimary) ?? product.images[0];

  return (
    <div className="group overflow-hidden rounded-card bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-hero">
      <div className="relative">
        <Link href={href} className="block">
          {primaryImage ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-image">
              <Image
                src={primaryImage.url}
                alt={primaryImage.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ) : (
            <IconTile
              icon={getCategoryIcon(product.categorySlug)}
              className="transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </Link>
        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-text-secondary shadow-card transition-colors hover:text-danger"
        >
          <Heart size={18} />
        </button>
      </div>
      <div className="p-6">
        <span className="text-caption font-semibold uppercase tracking-wider text-secondary">
          {product.categoryName}
        </span>
        <h3 className="mt-1 text-card-heading font-heading font-bold text-text-primary">
          <Link href={href}>{product.name}</Link>
        </h3>
        <p className="mt-2 text-sm text-text-secondary">{product.shortDescription}</p>
        <div className="mt-3 flex gap-4 text-xs text-text-secondary">
          <span>{product.material}</span>
          <span>{product.size}</span>
        </div>
        <div className="mt-5">
          <Button href={href} variant="secondary" className="w-full">
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
}
