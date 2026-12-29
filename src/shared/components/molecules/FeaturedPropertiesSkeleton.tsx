export function FeaturedPropertiesSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="h-[434px] animate-pulse rounded-[var(--radius-card)] ds-bg-surface-light"
        />
      ))}
    </div>
  );
}