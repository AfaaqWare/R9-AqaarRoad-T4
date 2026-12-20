
import { PropertyCard } from "@/shared/components/molecules/PropertyCard";
import type { FavoritesGridProps } from "@/modules/user/favorites/types/types";
import { Grid } from "@/shared/components/atoms/Grid";

function FavoritesGrid({ favorites, onRemove }: FavoritesGridProps) {
  return (
    <Grid
      items={favorites}
      getKey={(property) => property.propertyId}
      renderItem={(property) => (
        <PropertyCard
          property={{
            id: property.propertyId,
            title: property.title,
            price: property.price,
            currency: property.currency,
            areaSize: property.areaSize,
            bedroomsCount: property.bedroomsCount,
            bathroomsCount: property.bathroomsCount,
            primaryImage: property.primaryImage,
            state: property.state,
            isFavorited: true,
          }}
          href={`/properties/${property.propertyId}`}
          onFavoriteToggle={onRemove}
        />
      )}
    />
  );
}
export { FavoritesGrid };
