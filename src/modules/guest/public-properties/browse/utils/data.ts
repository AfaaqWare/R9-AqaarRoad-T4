import type { PropertySortDirection } from "@/shared/types/types";
import type {
  LocalizedOption,
  PriceRangeOption,
  PropertyFilters,
  FilterFieldConfig,
  PropertySortOption,
} from "../types/types";

export const PROPERTIES_PER_PAGE = 6;

export const INITIAL_PROPERTY_FILTERS: PropertyFilters = {
  city: "",
  projectStatus: "",
  developer: "",
  priceRange: "",
};

/** API accepts English city values; translated labels come from next-intl. */
export const CITY_OPTIONS: readonly LocalizedOption[] = [
  { value: "Cairo", labelKey: "cities.cairo" },
  { value: "New Cairo", labelKey: "cities.newCairo" },
  { value: "New Administrative Capital", labelKey: "cities.newCapital" },
  { value: "Sheikh Zayed", labelKey: "cities.sheikhZayed" },
  { value: "El Shorouk", labelKey: "cities.shorouk" },
] as const;

/** Merged price ranges with API bounds and translation keys. */
export const PRICE_RANGE_OPTIONS: readonly PriceRangeOption[] = [
  { value: "under-450k", labelKey: "priceRanges.under450k", max: 450000 },
  { value: "450k-700k", labelKey: "priceRanges.between450kAnd700k", min: 450000, max: 700000 },
  { value: "over-700k", labelKey: "priceRanges.over700k", min: 700000 },
] as const;

export const SORT_OPTION_KEYS: readonly LocalizedOption<PropertySortOption>[] = [
  { value: "newest", labelKey: "sortOptions.newest" },
  { value: "price_asc", labelKey: "sortOptions.priceAsc" },
  { value: "price_desc", labelKey: "sortOptions.priceDesc" },
  { value: "area_desc", labelKey: "sortOptions.areaDesc" },
] as const;

export const SORT_API_MAP: Record<
  PropertySortOption,
  { SortBy: string; SortDirection: PropertySortDirection }
> = {
  newest: { SortBy: "publishedAt", SortDirection: "desc" }, // currently omitted in searchParams.ts
  price_asc: { SortBy: "price", SortDirection: "asc" },
  price_desc: { SortBy: "price", SortDirection: "desc" },
  area_desc: { SortBy: "areaSize", SortDirection: "desc" }, // could also be "area"
};

export const PROJECT_STATUS_OPTIONS: readonly LocalizedOption[] = [
  { value: "Available", labelKey: "statuses.readyToMove" },
  { value: "UnderConstruction", labelKey: "statuses.underConstruction" },
  { value: "NewLaunch", labelKey: "statuses.newLaunch" },
] as const;

export const DEVELOPER_OPTIONS: readonly LocalizedOption[] = [
  { value: "Emaar Misr", labelKey: "developers.emaarMisr" },
  { value: "SODIC", labelKey: "developers.sodic" },
  { value: "Talaat Moustafa", labelKey: "developers.talaatMoustafa" },
  { value: "Mountain View", labelKey: "developers.mountainView" },
] as const;

export const FILTER_FIELDS: readonly FilterFieldConfig[] = [
  {
    key: "city",
    id: "properties-city-filter",
    labelKey: "cityLabel",
    placeholderKey: "allCities",
    options: CITY_OPTIONS,
  },
  {
    key: "projectStatus",
    id: "properties-status-filter",
    labelKey: "statusLabel",
    placeholderKey: "allStatuses",
    options: PROJECT_STATUS_OPTIONS,
  },
  {
    key: "developer",
    id: "properties-developer-filter",
    labelKey: "developerLabel",
    placeholderKey: "allDevelopers",
    options: DEVELOPER_OPTIONS,
  },
  {
    key: "priceRange",
    id: "properties-price-filter",
    labelKey: "priceRangeLabel",
    placeholderKey: "anyPrice",
    options: PRICE_RANGE_OPTIONS,
  },
] as const;
