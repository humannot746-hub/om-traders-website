import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { getSiteSettings } from "@/services/settings";

// The whole public site is admin-managed content, so it always renders
// fresh from Supabase rather than being statically cached at build time.
export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <>
      <Navbar companyName={settings.companyName} whatsapp={settings.whatsapp} />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloatingButton whatsapp={settings.whatsapp} />
    </>
  );
}
