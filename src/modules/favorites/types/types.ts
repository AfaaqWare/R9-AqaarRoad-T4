
import { ComponentProps } from "react";
import type { PropertyBase, PropertyCardData } from "@/shared/types/types";
import type { PaginatedResponse } from "@/shared/types/types";

// Favorites page

export type PropertyType = "apartment" | "villa" | "office"

export interface FavoriteProperty extends PropertyBase {
  propertyId: string;
  favoritedAtUtc: string;
}



export type FavoritesResponse = PaginatedResponse<FavoriteProperty>;

// FilterChips

export type FavoritesFilter = "all" | "apartment" | "villa" | "office";

export type FilterOption<T extends string> = {
  value: T
  label: string
}

export type FilterChipsProps<T extends string> = {
  options: readonly FilterOption<T>[]
  value: T
  onValueChange: (value: T) => void
  label: string
  className?: string
}

export type FavoritesToolbarProps = {
  filter: FavoritesFilter
  onFilterChange: (filter: FavoritesFilter) => void
  count: number
}


export type UseFavoritesResult = {
  favorites: FavoriteProperty[];
  filteredFavorites: FavoriteProperty[];
  isLoading: boolean;
  isError: boolean;
  remove: (propertyId: string) => void;
  isRemoving: boolean;
  currentPage: number;
  totalPages: number;
}; 
export type FavoritesGridProps = {
  favorites: FavoriteProperty[];
  onRemove: (propertyId: string) => void;
};



export type PropertyCardProps = Omit<
  ComponentProps<"div">,
  "children" | "property"
> & {
  property: PropertyCardData;
  href: string;
  onFavoriteToggle?: (propertyId: string) => void;
  imageSizes?: string;
};

