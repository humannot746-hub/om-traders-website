"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { X, MapPin, Camera } from "lucide-react";
import { IconTile } from "@/components/ui/IconTile";
import type { GalleryItem } from "@/services/gallery";

const aspectPattern = ["aspect-[4/5]", "aspect-square", "aspect-[4/3]", "aspect-[3/4]"];

export function GalleryMasonry({ items }: { items: GalleryItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string | "all">("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const galleryCategories = useMemo(
    () => Array.from(new Set(items.map((item) => item.category))),
    [items],
  );

  const filtered =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={`rounded-button px-4 py-2 text-sm font-medium transition-colors ${
            activeCategory === "all"
              ? "bg-primary text-white"
              : "bg-background-secondary text-text-secondary hover:bg-border"
          }`}
        >
          All Projects
        </button>
        {galleryCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-button px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === category
                ? "bg-primary text-white"
                : "bg-background-secondary text-text-secondary hover:bg-border"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {filtered.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group mb-6 block w-full break-inside-avoid overflow-hidden rounded-card text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-hero"
          >
            {item.imageUrl ? (
              <div
                className={`relative overflow-hidden ${aspectPattern[index % aspectPattern.length]}`}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ) : (
              <IconTile
                icon={Camera}
                className={`${aspectPattern[index % aspectPattern.length]} transition-transform duration-500 group-hover:scale-105`}
              />
            )}
            <div className="bg-white p-4">
              <span className="text-caption font-semibold uppercase tracking-wider text-secondary">
                {item.category}
              </span>
              <h3 className="mt-1 text-base font-heading font-bold text-text-primary">
                {item.title}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-text-secondary">
                <MapPin size={14} />
                {item.location}
              </p>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-modal bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-text-primary shadow-card"
            >
              <X size={20} />
            </button>
            {selected.imageUrl ? (
              <div className="relative aspect-video">
                <Image
                  src={selected.imageUrl}
                  alt={selected.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <IconTile icon={Camera} className="aspect-video rounded-none" />
            )}
            <div className="p-8">
              <span className="text-caption font-semibold uppercase tracking-wider text-secondary">
                {selected.category}
              </span>
              <h2 className="mt-1 text-card-heading font-heading font-bold text-text-primary">
                {selected.title}
              </h2>
              <p className="mt-1 flex items-center gap-1 text-sm text-text-secondary">
                <MapPin size={16} />
                {selected.location}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                {selected.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
