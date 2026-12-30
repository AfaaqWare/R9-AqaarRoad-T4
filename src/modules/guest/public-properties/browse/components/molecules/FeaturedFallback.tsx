import { FeaturedPropertiesSkeleton } from "@/shared/components/molecules/FeaturedPropertiesSkeleton";

export function FeaturedFallback() {
  return (
    <div className="mx-auto w-full max-w-[var(--container-width)] px-4">
      <FeaturedPropertiesSkeleton />
    </div>
  );
}
