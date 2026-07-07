"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { togglePermission, deleteRole } from "@/app/admin/(dashboard)/roles/actions";

export type Role = { id: string; name: string };
export type Permission = { id: string; name: string };

export function PermissionMatrix({
  roles,
  permissions,
  grants,
}: {
  roles: Role[];
  permissions: Permission[];
  grants: Set<string>;
}) {
  const [pending, setPending] = useState<string | null>(null);

  function key(roleId: string, permissionId: string) {
    return `${roleId}:${permissionId}`;
  }

  async function handleToggle(roleId: string, permissionId: string, checked: boolean) {
    const k = key(roleId, permissionId);
    setPending(k);
    try {
      await togglePermission(roleId, permissionId, checked);
    } finally {
      setPending(null);
    }
  }

  return (
    <div className="overflow-x-auto rounded-card border border-border bg-white shadow-card">
      <table className="w-full text-left text-sm">
        <thead className="bg-background-secondary text-xs uppercase tracking-wide text-text-secondary">
          <tr>
            <th className="sticky left-0 bg-background-secondary px-4 py-3">Permission</th>
            {roles.map((role) => (
              <th key={role.id} className="px-4 py-3 text-center">
                <div className="flex items-center justify-center gap-2">
                  {role.name}
                  {role.name !== "Owner" && (
                    <ConfirmDialog
                      title="Delete Role"
                      description={`Delete the "${role.name}" role? Users assigned to it will lose access.`}
                      onConfirm={() => deleteRole(role.id)}
                      trigger={
                        <button
                          type="button"
                          aria-label={`Delete ${role.name} role`}
                          className="text-text-secondary hover:text-danger"
                        >
                          <Trash2 size={14} />
                        </button>
                      }
                    />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {permissions.map((permission) => (
            <tr key={permission.id}>
              <td className="sticky left-0 bg-white px-4 py-3 font-medium text-text-primary">
                {permission.name}
              </td>
              {roles.map((role) => {
                const k = key(role.id, permission.id);
                const checked = grants.has(k);
                const isOwner = role.name === "Owner";
                return (
                  <td key={role.id} className="px-4 py-3 text-center">
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={isOwner || pending === k}
                      onChange={(e) => handleToggle(role.id, permission.id, e.target.checked)}
                      className="h-4 w-4 rounded border-border accent-secondary disabled:opacity-50"
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
