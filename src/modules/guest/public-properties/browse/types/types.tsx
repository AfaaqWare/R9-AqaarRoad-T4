import type { PropertySummary } from "@/shared/types/types";

export type PropertySortOption = "newest" | "price_asc" | "price_desc" | "area_desc";

export type PriceRangeKey = "under-450k" | "450k-700k" | "over-700k";

export interface PropertyFilters {
  city: string;
  projectStatus: string;
  developer: string;
  priceRange: PriceRangeKey | "";
}

export interface FilterFieldConfig {
  key: keyof PropertyFilters;
  id: string;
  labelKey: string;
  placeholderKey: string;
  options: readonly LocalizedOption[];
}

export interface LocalizedOption<T extends string = string> {
  value: T;
  labelKey: string;
}

export interface PriceRangeOption extends LocalizedOption<PriceRangeKey> {
  min?: number;
  max?: number;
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

export interface UsePropertiesResult {
  properties: PropertySummary[];
  totalCount: number;
  draftFilters: PropertyFilters;
  appliedFilters: PropertyFilters;
  sortBy: PropertySortOption;
  currentPage: number;
  totalPages: number;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
  updateDraftFilter: <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => void;
  applyFilters: () => void;
  toggleFavorite: (propertyId: string) => void;
  setSortBy: (sort: PropertySortOption) => void;
  setCurrentPage: (page: number) => void;
}
