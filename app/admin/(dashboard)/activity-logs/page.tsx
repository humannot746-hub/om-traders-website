import type { Metadata } from "next";
import { History } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Activity Logs | Om Traders Admin" };

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const actionStyles: Record<string, string> = {
  insert: "bg-success/10 text-success",
  update: "bg-secondary/10 text-secondary",
  delete: "bg-danger/10 text-danger",
};

export default async function AdminActivityLogsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("activity_logs")
    .select("id, action, entity_type, description, created_at, users(full_name)")
    .order("created_at", { ascending: false })
    .limit(200);

  const logs = data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">
          Activity Logs
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Audit trail of admin actions across the platform.
        </p>
      </div>

      <div className="rounded-card border border-border bg-white shadow-card">
        {logs.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-16 text-text-secondary">
            <History size={28} />
            <p className="text-sm">No activity recorded yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-background-secondary text-xs uppercase tracking-wide text-text-secondary">
                <tr>
                  <th className="px-4 py-3">Action</th>
                  <th className="px-4 py-3">Entity</th>
                  <th className="px-4 py-3">Description</th>
                  <th className="px-4 py-3">By</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {logs.map((log) => {
                  const user = Array.isArray(log.users) ? log.users[0] : log.users;
                  return (
                    <tr key={log.id}>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                            actionStyles[log.action] ?? "bg-text-secondary/10 text-text-secondary"
                          }`}
                        >
                          {log.action}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-text-secondary">{log.entity_type ?? "—"}</td>
                      <td className="px-4 py-3 text-text-primary">{log.description}</td>
                      <td className="px-4 py-3 text-text-secondary">
                        {user?.full_name ?? "System"}
                      </td>
                      <td className="px-4 py-3 text-text-secondary">
                        {formatDate(log.created_at)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
