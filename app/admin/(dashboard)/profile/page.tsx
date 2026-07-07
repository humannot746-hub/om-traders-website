import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth/current-admin";
import { ProfileNameForm } from "@/components/admin/profile/ProfileNameForm";
import { PasswordChangeForm } from "@/components/admin/profile/PasswordChangeForm";

export const metadata: Metadata = { title: "Profile | Om Traders Admin" };

export default async function AdminProfilePage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">Profile</h1>
        <p className="mt-1 text-sm text-text-secondary">Manage your account details.</p>
      </div>

      <section className="space-y-4 rounded-card border border-border bg-white p-6 shadow-card">
        <h2 className="text-card-heading font-heading font-bold text-text-primary">
          Account Details
        </h2>
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-text-secondary">Email</dt>
            <dd className="mt-1 text-text-primary">{admin.email}</dd>
          </div>
          <div>
            <dt className="text-text-secondary">Role</dt>
            <dd className="mt-1 text-text-primary">{admin.roleName ?? "No Role Assigned"}</dd>
          </div>
        </dl>
      </section>

      <section className="space-y-4 rounded-card border border-border bg-white p-6 shadow-card">
        <h2 className="text-card-heading font-heading font-bold text-text-primary">
          Update Name
        </h2>
        <ProfileNameForm fullName={admin.fullName} />
      </section>

      <section className="space-y-4 rounded-card border border-border bg-white p-6 shadow-card">
        <h2 className="text-card-heading font-heading font-bold text-text-primary">
          Change Password
        </h2>
        <PasswordChangeForm />
      </section>
    </div>
  );
}
