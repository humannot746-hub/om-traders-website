export function StatusBadge({ active, activeLabel = "Active", inactiveLabel = "Inactive" }: {
  active: boolean;
  activeLabel?: string;
  inactiveLabel?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
        active ? "bg-success/10 text-success" : "bg-text-secondary/10 text-text-secondary"
      }`}
    >
      {active ? activeLabel : inactiveLabel}
    </span>
  );
}
