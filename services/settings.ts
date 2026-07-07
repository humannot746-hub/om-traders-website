import { createClient } from "@/lib/supabase/server";

export type SiteSettings = {
  companyName: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  googleMapUrl: string | null;
  instagram: string;
  facebook: string;
  youtube: string;
  metaTitle: string;
  metaDescription: string;
  footerContent: string | null;
  copyrightText: string | null;
  businessHours: { day: string; hours: string }[];
};

const FALLBACK: SiteSettings = {
  companyName: "Om Traders",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "info@omtraders.in",
  address: "Anand, Gujarat",
  googleMapUrl: null,
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  youtube: "https://youtube.com",
  metaTitle: "Om Traders | Premium Tiles, Granite, Marble & Sanitary Ware",
  metaDescription:
    "Om Traders is a premium building materials showroom offering tiles, granite, marble, natural stone, sanitary ware and bath fittings.",
  footerContent: null,
  copyrightText: null,
  businessHours: [
    { day: "Monday - Saturday", hours: "9:30 AM - 8:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 2:00 PM" },
  ],
};

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("website_settings")
    .select(
      "company_name, phone, whatsapp_number, email, address, google_map_url, instagram_url, facebook_url, youtube_url, meta_title, meta_description, footer_content, copyright_text, business_hours",
    )
    .single();

  if (!data) return FALLBACK;

  const businessHours = Array.isArray(data.business_hours)
    ? (data.business_hours as { day: string; hours: string }[])
    : FALLBACK.businessHours;

  return {
    companyName: data.company_name || FALLBACK.companyName,
    phone: data.phone || FALLBACK.phone,
    whatsapp: data.whatsapp_number || FALLBACK.whatsapp,
    email: data.email || FALLBACK.email,
    address: data.address || FALLBACK.address,
    googleMapUrl: data.google_map_url,
    instagram: data.instagram_url || FALLBACK.instagram,
    facebook: data.facebook_url || FALLBACK.facebook,
    youtube: data.youtube_url || FALLBACK.youtube,
    metaTitle: data.meta_title || FALLBACK.metaTitle,
    metaDescription: data.meta_description || FALLBACK.metaDescription,
    footerContent: data.footer_content,
    copyrightText: data.copyright_text,
    businessHours,
  };
}
