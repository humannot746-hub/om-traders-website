import {
  LayoutGrid,
  Gem,
  Sparkles,
  Layers,
  Mountain,
  Hexagon,
  Atom,
  Droplets,
  ShowerHead,
  HardHat,
  type LucideIcon,
} from "lucide-react";

export const categoryIcons: Record<string, LucideIcon> = {
  tiles: LayoutGrid,
  granite: Gem,
  marble: Sparkles,
  "artificial-stone": Layers,
  "natural-stone": Mountain,
  quartz: Hexagon,
  "nano-stone": Atom,
  "sanitary-ware": Droplets,
  "bath-fittings": ShowerHead,
  "construction-solutions": HardHat,
};

export const defaultCategoryIcon: LucideIcon = LayoutGrid;

export function getCategoryIcon(categorySlug: string): LucideIcon {
  return categoryIcons[categorySlug] ?? defaultCategoryIcon;
}
