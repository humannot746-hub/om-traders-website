import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { NotificationsList } from "@/components/admin/notifications/NotificationsList";

export const metadata: Metadata = { title: "Notifications | Om Traders Admin" };

export default async function AdminNotificationsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("notifications")
    .select("id, type, title, message, is_read, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Notifications
        </h1>
        <p className="mt-1 text-sm text-text-secondary">Stay updated on system activity.</p>
      </div>

      <NotificationsList notifications={data ?? []} />
    </div>
  );
}
