import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getCurrentAdmin } from "@/lib/auth/current-admin";
import { Button } from "@/components/ui/Button";
import { UsersTable } from "@/components/admin/users/UsersTable";

export const metadata: Metadata = { title: "Users | Om Traders Admin" };

export default async function AdminUsersPage() {
  const supabase = await createClient();
  const [{ data }, admin] = await Promise.all([
    supabase
      .from("users")
      .select("id, full_name, email, status, last_login_at, roles(name)")
      .order("created_at", { ascending: true }),
    getCurrentAdmin(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-heading font-heading font-bold text-text-primary">Users</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage admin accounts and their roles.
          </p>
        </div>
        <Button href="/admin/users/new">
          <Plus size={16} />
          Add User
        </Button>
      </div>

      <UsersTable users={data ?? []} currentUserId={admin?.id ?? ""} />
    </div>
  );
}
