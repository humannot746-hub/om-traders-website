import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { PermissionMatrix } from "@/components/admin/roles/PermissionMatrix";
import { AddRoleForm } from "@/components/admin/roles/AddRoleForm";

export const metadata: Metadata = { title: "Roles | Om Traders Admin" };

export default async function AdminRolesPage() {
  const supabase = await createClient();

  const [{ data: roles }, { data: permissions }, { data: rolePermissions }] = await Promise.all([
    supabase.from("roles").select("id, name").order("created_at", { ascending: true }),
    supabase.from("permissions").select("id, name").order("name"),
    supabase.from("role_permissions").select("role_id, permission_id"),
  ]);

  const grants = new Set(
    (rolePermissions ?? []).map((rp) => `${rp.role_id}:${rp.permission_id}`),
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Roles & Permissions
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Control what each role can access across the admin panel. The Owner role always has
          full access.
        </p>
      </div>

      <div className="rounded-card border border-border bg-white p-6 shadow-card">
        <AddRoleForm />
      </div>

      <PermissionMatrix roles={roles ?? []} permissions={permissions ?? []} grants={grants} />
    </div>
  );
}
