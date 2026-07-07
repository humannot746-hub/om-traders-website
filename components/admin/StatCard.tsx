import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number | string;
  icon: LucideIcon;
}) {
  return (
    <div className="rounded-card border border-border bg-white p-6 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-sm text-text-secondary">{label}</p>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white">
          <Icon size={16} />
        </div>
      </div>
      <p className="mt-3 text-page-heading font-heading font-bold text-text-primary">{value}</p>
    </div>
  );
}
