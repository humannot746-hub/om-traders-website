// Marketing copy with no backing database column — everything else
// (contact details, socials, categories, testimonials) now comes live
// from services/*.ts.
export const siteCopy = {
  tagline: "Premium Tiles, Granite, Marble & Bath Essentials",
  description:
    "Om Traders is a premium building materials showroom serving Anand, Nadiad, Kheda, Ahmedabad and Vadodara with tiles, granite, marble, natural stone, sanitary ware and bath fittings.",
  serviceArea: "Anand, Nadiad, Kheda, Ahmedabad & Vadodara",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export type StatContent = { value: string; label: string };

// Illustrative figures — replace with verified business numbers from the owner.
export const stats: StatContent[] = [
  { value: "15+", label: "Years of Trust" },
  { value: "10,000+", label: "Happy Customers" },
  { value: "500+", label: "Product Collections" },
  { value: "5", label: "Cities Served" },
];

export type WhyChooseUsItem = { title: string; description: string };

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    title: "Curated Collections",
    description:
      "Every product is handpicked for quality, finish and long-term durability.",
  },
  {
    title: "Expert Guidance",
    description:
      "Our team helps architects, builders and homeowners choose the right material.",
  },
  {
    title: "Showroom Experience",
    description:
      "See and feel every material in person before you decide, no guesswork.",
  },
  {
    title: "Trusted Locally",
    description:
      "Serving Anand, Nadiad, Kheda, Ahmedabad and Vadodara for over a decade.",
  },
];

export type ProcessStep = { step: string; title: string; description: string };

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Browse the Collection",
    description: "Explore our range of tiles, stone and sanitary ware online.",
  },
  {
    step: "02",
    title: "Visit the Showroom",
    description: "Experience the texture, finish and scale in person.",
  },
  {
    step: "03",
    title: "Get Expert Advice",
    description: "Our specialists help you match material to your project.",
  },
  {
    step: "04",
    title: "Confirm & Install",
    description: "Finalise your order and we coordinate delivery with you.",
  },
];
