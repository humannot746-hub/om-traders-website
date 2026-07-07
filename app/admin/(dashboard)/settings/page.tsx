import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { SettingsForm } from "@/components/admin/settings/SettingsForm";
import { updateWebsiteSettings } from "@/app/admin/(dashboard)/settings/actions";

export const metadata: Metadata = { title: "Website Settings | Om Traders Admin" };

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const { data: settings } = await supabase
    .from("website_settings")
    .select(
      "id, company_name, phone, whatsapp_number, email, address, google_map_url, instagram_url, facebook_url, youtube_url, meta_title, meta_description, footer_content, copyright_text",
    )
    .single();

  if (!settings) {
    return (
      <p className="text-sm text-text-secondary">
        Website settings row not found. Please contact support.
      </p>
    );
  }

  const boundAction = updateWebsiteSettings.bind(null, settings.id);

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Website Settings
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Manage company details shown across the public website.
        </p>
      </div>

      <SettingsForm action={boundAction} settings={settings} />
    </div>
  );
}
