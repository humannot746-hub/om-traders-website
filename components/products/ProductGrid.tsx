"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/services/products";
import type { CategoryContent } from "@/services/categories";

const PAGE_SIZE = 12;

export function ProductGrid({
  products,
  categories = [],
  showCategoryFilter = true,
}: {
  products: Product[];
  categories?: CategoryContent[];
  showCategoryFilter?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | "all">("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.categorySlug === activeCategory;
      const matchesQuery =
        !q ||
        [product.name, product.material, product.color, product.finish]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [products, query, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const availableCategories = showCategoryFilter
    ? categories.filter((category) =>
        products.some((product) => product.categorySlug === category.slug),
      )
    : [];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
          />
          <input
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search by name, material or colour"
            className="w-full rounded-input border border-border bg-white py-3 pl-11 pr-4 text-sm text-text-primary outline-none transition-colors focus:border-secondary"
          />
        </div>
      </div>

      {showCategoryFilter && availableCategories.length > 1 && (
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setPage(1);
            }}
            className={`rounded-button px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === "all"
                ? "bg-primary text-white"
                : "bg-background-secondary text-text-secondary hover:bg-border"
            }`}
          >
            All
          </button>
          {availableCategories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => {
                setActiveCategory(category.slug);
                setPage(1);
              }}
              className={`rounded-button px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === category.slug
                  ? "bg-primary text-white"
                  : "bg-background-secondary text-text-secondary hover:bg-border"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <div className="mt-16 rounded-card border border-dashed border-border py-16 text-center">
          <p className="text-base font-medium text-text-primary">No products found</p>
          <p className="mt-1 text-sm text-text-secondary">
            Try a different search term or category.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, index) => {
            const pageNumber = index + 1;
            return (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                className={`h-10 w-10 rounded-button text-sm font-medium transition-colors ${
                  page === pageNumber
                    ? "bg-primary text-white"
                    : "bg-background-secondary text-text-secondary hover:bg-border"
                }`}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
