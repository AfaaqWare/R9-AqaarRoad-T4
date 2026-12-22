import type { PaginatedResponse, PropertyBase } from "@/shared/types/types";

export type PropertySortOption = "newest" | "price_asc" | "price_desc" | "area_desc";

export interface PropertyListingItem extends PropertyBase {
  id: string;
  sellerId: string;
  areaUnit: string;
  rentPeriod: string | null;
  isFavorited: boolean;
}

export type PropertiesResponse = PaginatedResponse<PropertyListingItem>;

export interface PropertyFilters {
  city: string;
  projectStatus: string;
  developer: string;
  priceRange: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface PriceRangeOption extends SelectOption {
  min?: number;
  max?: number;
}
export const SORT_OPTION_KEYS: Array<{ value: PropertySortOption; labelKey: string }> = [
  { value: "newest", labelKey: "sortOptions.newest" },
  { value: "price_asc", labelKey: "sortOptions.priceAsc" },
  { value: "price_desc", labelKey: "sortOptions.priceDesc" },
  { value: "area_desc", labelKey: "sortOptions.areaDesc" },
];
export interface UsePropertiesResult {
  properties: PropertyListingItem[];
  totalCount: number;
  draftFilters: PropertyFilters;
  appliedFilters: PropertyFilters;
  sortBy: PropertySortOption;
  currentPage: number;
  totalPages: number;
  isFiltered: boolean;
  updateDraftFilter: <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => void;
  applyFilters: () => void;
  toggleFavorite: (propertyId: string) => void;
  setSortBy: (sort: PropertySortOption) => void;
  setCurrentPage: (page: number) => void;
}

export interface PropertiesFilterBarProps {
  filters: PropertyFilters;
  onFilterChange: <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => void;
  onSubmit: () => void;
}

export interface PropertiesResultsHeaderProps {
  totalCount: number;
  activeLocationSummary: string;
  sortBy: PropertySortOption;
  onSortChange: (sort: PropertySortOption) => void;
}

export interface PropertiesPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
export interface UsePropertiesResult {
  properties: PropertyListingItem[];
  totalCount: number;
  draftFilters: PropertyFilters;
  appliedFilters: PropertyFilters;
  sortBy: PropertySortOption;
  currentPage: number;
  totalPages: number;
  isFiltered: boolean;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
  updateDraftFilter: <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => void;
  applyFilters: () => void;
  toggleFavorite: (propertyId: string) => void;
  setSortBy: (sort: PropertySortOption) => void;
  setCurrentPage: (page: number) => void;
}
export interface PropertyCardProps {
  property: PropertyListingItem;
  href: string;
  onFavoriteToggle?: (propertyId: string) => void;
  imageSizes?: string;
}
