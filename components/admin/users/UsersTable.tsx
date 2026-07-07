"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Pencil } from "lucide-react";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { toggleUserStatus } from "@/app/admin/(dashboard)/users/actions";

export type UserRow = {
  id: string;
  full_name: string;
  email: string;
  status: boolean;
  last_login_at: string | null;
  roles: { name: string } | { name: string }[] | null;
};

function getRoleName(row: UserRow) {
  if (!row.roles) return "No Role";
  return Array.isArray(row.roles) ? (row.roles[0]?.name ?? "No Role") : row.roles.name;
}

export function UsersTable({ users, currentUserId }: { users: UserRow[]; currentUserId: string }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) => u.full_name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
    );
  }, [users, query]);

  return (
    <div className="rounded-card border border-border bg-white shadow-card">
      <div className="border-b border-border p-4">
        <div className="relative max-w-sm">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users..."
            className="w-full rounded-input border border-border py-2 pl-9 pr-3 text-sm outline-none focus:border-secondary"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background-secondary text-xs uppercase tracking-wide text-text-secondary">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-text-secondary">
                  No users found.
                </td>
              </tr>
            ) : (
              filtered.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3 font-medium text-text-primary">
                    {user.full_name}
                    {user.id === currentUserId && (
                      <span className="ml-2 rounded-full bg-secondary/10 px-2 py-0.5 text-xs text-secondary">
                        You
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-text-secondary">{user.email}</td>
                  <td className="px-4 py-3 text-text-secondary">{getRoleName(user)}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      disabled={user.id === currentUserId}
                      onClick={() => toggleUserStatus(user.id, !user.status)}
                      className="disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <StatusBadge active={user.status} />
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/users/${user.id}/edit`}
                      aria-label="Edit user"
                      className="inline-flex rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                    >
                      <Pencil size={16} />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
