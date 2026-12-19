
// import { ComponentProps } from "react";

// // Favorites page
// export type PropertyType = "apartment" | "villa" | "office"
// export interface FavoriteProperty {
//   propertyId: string;
//   title: string;
//   purpose: string;
//   status: string;
//   type: PropertyType;
//   price: number;
//   currency: string;
//   areaSize: number;
//   bedroomsCount: number;
//   bathroomsCount: number;
//   primaryImage: string|null;
//   city: string;
//   state: string;
//   publishedAtUtc: string;
//   favoritedAtUtc: string;
// }

// export interface FavoritePropertiesResponse {
//   items: FavoriteProperty[];
//   page: number;
//   pageSize: number;
//   totalCount: number;
//   totalPages: number;
// }


// // FilterChips

// export type FavoritesFilter = "all" | "apartment" | "villa" | "office";

// export type FilterOption<T extends string> = {
//   value: T
//   label: string
// }

// export type FilterChipsProps<T extends string> = {
//   options: readonly FilterOption<T>[]
//   value: T
//   onValueChange: (value: T) => void
//   label: string
//   className?: string
// }

// export type FavoritesToolbarProps = {
//   filter: FavoritesFilter
//   onFilterChange: (filter: FavoritesFilter) => void
//   count: number
// }


// export interface FavoriteProperty {
//   propertyId: string;
//   title: string;
//   purpose: string;
//   status: string;
//   propertyType: PropertyType;
//   price: number;
//   currency: string;
//   areaSize: number;
//   bedroomsCount: number;
//   bathroomsCount: number;
//   primaryImage: string|null;
//   city: string;
//   state: string;
//   publishedAtUtc: string;
//   favoritedAtUtc: string;
// }

// export interface FavoritePropertiesResponse {
//   items: FavoriteProperty[];
//   page: number;
//   pageSize: number;
//   totalCount: number;
//   totalPages: number;
// }

// export interface UseFavoritesResult {
//   favorites: FavoriteProperty[];
//   filteredFavorites: FavoriteProperty[];
//   isLoading: boolean;
//   isError: boolean;
//   remove: (propertyId: string) => void;
//   isRemoving: boolean;
// }

// export type FavoritesGridProps = {
//   favorites: FavoriteProperty[];
//   onRemove: (propertyId: string) => void;
// };
// export type PropertyCardProps = Omit<
//   ComponentProps<"div">,
//   "children" | "property"
// > & {
//   property: FavoriteProperty;
//   href: string;
//   onFavoriteToggle?: (propertyId: string) => void;
//   imageSizes?: string;
// };
// export interface AddFavoriteResponse {
//   propertyId: string;
//   favoritedAtUtc: string;
// }


import { ComponentProps } from "react";

// Favorites page
export type PropertyType = "apartment" | "villa" | "office"
export interface FavoriteProperty {
  propertyId: string;
  title: string;
  purpose: string;
  status: string;
  type: PropertyType;
  price: number;
  currency: string;
  areaSize: number;
  bedroomsCount: number;
  bathroomsCount: number;
  primaryImage: string|null;
  city: string;
  state: string;
  publishedAtUtc: string;
  favoritedAtUtc: string;
}

export interface FavoritePropertiesResponse {
  items: FavoriteProperty[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}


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


export interface FavoriteProperty {
  propertyId: string;
  title: string;
  purpose: string;
  status: string;
  propertyType: PropertyType;
  price: number;
  currency: string;
  areaSize: number;
  bedroomsCount: number;
  bathroomsCount: number;
  primaryImage: string|null;
  city: string;
  state: string;
  publishedAtUtc: string;
  favoritedAtUtc: string;
}

export interface FavoritePropertiesResponse {
  items: FavoriteProperty[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface UseFavoritesResult {
  favorites: FavoriteProperty[];
  filteredFavorites: FavoriteProperty[];
  isLoading: boolean;
  isError: boolean;
  remove: (propertyId: string) => void;
  isRemoving: boolean;
}

export type FavoritesGridProps = {
  favorites: FavoriteProperty[];
  onRemove: (propertyId: string) => void;
};
export type PropertyCardProps = Omit<
  ComponentProps<"div">,
  "children" | "property"
> & {
  property: FavoriteProperty;
  href: string;
  onFavoriteToggle?: (propertyId: string) => void;
  imageSizes?: string;
};
// export interface AddFavoriteResponse {
//   propertyId: string;
//   favoritedAtUtc: string;
// }