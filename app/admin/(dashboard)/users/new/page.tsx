import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { UserForm } from "@/components/admin/users/UserForm";
import { createUserProfile } from "@/app/admin/(dashboard)/users/actions";

export const metadata: Metadata = { title: "Add User | Om Traders Admin" };

export default async function NewUserPage() {
  const supabase = await createClient();
  const { data: roles } = await supabase.from("roles").select("id, name").order("name");

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">Add User</h1>
        <p className="mt-1 text-sm text-text-secondary">Grant admin access to a new user.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <UserForm
          action={createUserProfile}
          roles={roles ?? []}
          mode="create"
          submitLabel="Add User"
        />
      </div>
    </div>
  );
}
