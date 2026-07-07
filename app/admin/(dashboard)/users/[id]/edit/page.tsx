import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { UserForm } from "@/components/admin/users/UserForm";
import { updateUser } from "@/app/admin/(dashboard)/users/actions";

export const metadata: Metadata = { title: "Edit User | Om Traders Admin" };

export default async function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: user }, { data: roles }] = await Promise.all([
    supabase.from("users").select("id, full_name, email, role_id, status").eq("id", id).single(),
    supabase.from("roles").select("id, name").order("name"),
  ]);

  if (!user) notFound();

  const boundAction = updateUser.bind(null, id);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">Edit User</h1>
        <p className="mt-1 text-sm text-text-secondary">Update &ldquo;{user.full_name}&rdquo;.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <UserForm
          action={boundAction}
          roles={roles ?? []}
          mode="edit"
          defaultValues={user}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}
