import Image from "next/image";
import { Camera, MapPin } from "lucide-react";
import { IconTile } from "@/components/ui/IconTile";

type GalleryCardItem = {
  title: string;
  location: string;
  category: string;
  imageUrl?: string;
};

export function GalleryCard({ item }: { item: GalleryCardItem }) {
  return (
    <div className="group relative overflow-hidden rounded-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-hero">
      {item.imageUrl ? (
        <div className="relative aspect-square">
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <IconTile
          icon={Camera}
          className="aspect-square transition-transform duration-500 group-hover:scale-105"
        />
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5">
        <span className="text-caption font-semibold uppercase tracking-wider text-accent">
          {item.category}
        </span>
        <h3 className="mt-1 text-base font-heading font-bold text-white">{item.title}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-white/80">
          <MapPin size={14} />
          {item.location}
        </p>
      </div>
    </div>
  );
}
