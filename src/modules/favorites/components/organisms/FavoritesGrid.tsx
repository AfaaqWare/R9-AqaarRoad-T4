
import { PropertyCard } from "@/shared/components/molecules/PropertyCard";
import type { FavoritesGridProps } from "@/modules/favorites/types/types";


function FavoritesGrid({ favorites, onRemove }: FavoritesGridProps) {
  return (
    <ul className="grid gap-(--space-xl) sm:grid-cols-2 lg:grid-cols-3">
      {favorites.map((property) => (
        <li key={property.propertyId}>
          <PropertyCard
            property={property}
            href={`/properties/${property.propertyId}`}
            onFavoriteToggle={onRemove}
          />
        </li>
      ))}
    </ul>
  );
}

export { FavoritesGrid };
