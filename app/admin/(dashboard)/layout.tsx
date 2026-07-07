import { redirect } from "next/navigation";
import { CircleAlert } from "lucide-react";
import { getAdminSession, getMyPermissions } from "@/lib/auth/current-admin";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { LogoutButton } from "@/components/admin/LogoutButton";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();

  if (session.state === "unauthenticated") {
    redirect("/admin/login");
  }

  if (session.state === "no-profile") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background-dark px-4 text-center">
        <CircleAlert size={40} className="text-danger" />
        <h1 className="mt-4 text-card-heading font-heading font-bold text-white">
          No Admin Profile Found
        </h1>
        <p className="mt-2 max-w-md text-sm text-white/70">
          You&apos;re signed in as <span className="text-white">{session.email}</span>, but this
          account has no admin profile or role assigned yet. Ask an Owner to add you from Users
          management, or sign in with a different account.
        </p>
        <LogoutButton className="mt-6" />
      </div>
    );
  }

  const { admin } = session;
  if (!admin.status) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background-dark px-4 text-center">
        <CircleAlert size={40} className="text-danger" />
        <h1 className="mt-4 text-card-heading font-heading font-bold text-white">
          Account Disabled
        </h1>
        <p className="mt-2 max-w-md text-sm text-white/70">
          Your admin account has been disabled. Contact an Owner if you believe this is a
          mistake.
        </p>
        <LogoutButton className="mt-6" />
      </div>
    );
  }

  const permissions = Array.from(await getMyPermissions());

  return (
    <div className="flex min-h-screen bg-background-secondary">
      <AdminSidebar permissions={permissions} />
      <div className="flex flex-1 flex-col">
        <AdminHeader admin={admin} />
        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
  );
}
