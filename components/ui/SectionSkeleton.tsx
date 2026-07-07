export function SectionSkeleton({ className = "py-24" }: { className?: string }) {
  return (
    <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="mx-auto mb-12 h-8 w-64 animate-pulse rounded-button bg-border" />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-card bg-border" />
        ))}
      </div>
    </div>
  );
}
