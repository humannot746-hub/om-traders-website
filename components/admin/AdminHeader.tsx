import type { CurrentAdmin } from "@/lib/auth/current-admin";

export function AdminHeader({ admin }: { admin: CurrentAdmin }) {
  const initials = admin.fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="flex items-center justify-end gap-3 border-b border-border bg-white px-8 py-4">
      <div className="text-right">
        <p className="text-sm font-medium text-text-primary">{admin.fullName}</p>
        <p className="text-xs text-text-secondary">{admin.roleName ?? "No Role Assigned"}</p>
      </div>
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-semibold text-white">
        {initials}
      </div>
    </header>
  );
}
