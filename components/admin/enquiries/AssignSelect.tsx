"use client";

import { assignEnquiry } from "@/app/admin/(dashboard)/enquiries/actions";

export type AssignableUser = { id: string; full_name: string };

export function AssignSelect({
  enquiryId,
  currentAssignee,
  users,
}: {
  enquiryId: string;
  currentAssignee: string | null;
  users: AssignableUser[];
}) {
  return (
    <select
      defaultValue={currentAssignee ?? ""}
      onChange={(e) => assignEnquiry(enquiryId, e.target.value || null)}
      className="w-full rounded-input border border-border px-4 py-2.5 text-sm outline-none focus:border-secondary"
    >
      <option value="">Unassigned</option>
      {users.map((user) => (
        <option key={user.id} value={user.id}>
          {user.full_name}
        </option>
      ))}
    </select>
  );
}
