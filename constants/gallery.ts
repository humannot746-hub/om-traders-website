export type GalleryItem = {
  slug: string;
  title: string;
  location: string;
  category: string;
  description: string;
  featured: boolean;
};

export const galleryItems: GalleryItem[] = [
  {
    slug: "modern-villa-flooring-anand",
    title: "Modern Villa Flooring",
    location: "Anand",
    category: "Tiles",
    description: "Large-format vitrified tiles installed across a 4,000 sq ft villa.",
    featured: true,
  },
  {
    slug: "luxury-kitchen-countertop-vadodara",
    title: "Luxury Kitchen Countertop",
    location: "Vadodara",
    category: "Granite",
    description: "Onyx Black granite countertop with a waterfall island edge.",
    featured: true,
  },
  {
    slug: "marble-lobby-installation-nadiad",
    title: "Marble Lobby Installation",
    location: "Nadiad",
    category: "Marble",
    description: "Statuario marble flooring for a corporate office lobby.",
    featured: false,
  },
  {
    slug: "contemporary-bathroom-fitout-ahmedabad",
    title: "Contemporary Bathroom Fit-out",
    location: "Ahmedabad",
    category: "Bath Fittings",
    description: "Full bathroom renovation with rain showers and matte black fittings.",
    featured: true,
  },
  {
    slug: "outdoor-courtyard-stone-anand",
    title: "Outdoor Courtyard Stone",
    location: "Anand",
    category: "Natural Stone",
    description: "Kota Blue stone flooring for a landscaped courtyard.",
    featured: false,
  },
  {
    slug: "quartz-kitchen-island-kheda",
    title: "Quartz Kitchen Island",
    location: "Kheda",
    category: "Quartz",
    description: "Everest Quartz island countertop for a modern family kitchen.",
    featured: false,
  },
  {
    slug: "hotel-washroom-sanitary-vadodara",
    title: "Hotel Washroom Fit-out",
    location: "Vadodara",
    category: "Sanitary Ware",
    description: "Wall-mounted basins and commodes across a 40-room boutique hotel.",
    featured: false,
  },
  {
    slug: "showroom-elevation-nano-stone-anand",
    title: "Showroom Elevation",
    location: "Anand",
    category: "Nano Stone",
    description: "Large-format nano stone panels for a striking commercial facade.",
    featured: false,
  },
  {
    slug: "residential-parking-tiles-nadiad",
    title: "Residential Parking Tiles",
    location: "Nadiad",
    category: "Tiles",
    description: "Anti-skid rustic tiles for a private residence parking area.",
    featured: false,
  },
  {
    slug: "office-facade-granite-ahmedabad",
    title: "Office Facade Cladding",
    location: "Ahmedabad",
    category: "Granite",
    description: "Ivory Brown granite cladding across a five-storey office building.",
    featured: false,
  },
  {
    slug: "spa-bathroom-marble-vadodara",
    title: "Spa-Style Bathroom",
    location: "Vadodara",
    category: "Marble",
    description: "Full marble cladding paired with premium bath fittings.",
    featured: false,
  },
  {
    slug: "engineered-stone-vanity-anand",
    title: "Engineered Stone Vanity Tops",
    location: "Anand",
    category: "Artificial Stone",
    description: "Calacatta-finish engineered stone vanity tops for a residential project.",
    featured: false,
  },
];

export const galleryCategories = Array.from(
  new Set(galleryItems.map((item) => item.category)),
);
