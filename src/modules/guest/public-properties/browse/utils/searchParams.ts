import type { PropertiesQueryParams } from "@/shared/types/types";
import type { PriceRangeKey, PropertyFilters, PropertySortOption } from "../types/types";
import { PRICE_RANGE_OPTIONS, PROPERTIES_PER_PAGE, SORT_API_MAP, SORT_OPTION_KEYS } from "./data";

export interface ParsedBrowseState {
  filters: PropertyFilters;
  sortBy: PropertySortOption;
  page: number;
}

type RawSearchParams = Record<string, string | string[] | undefined>;

function readSingle(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function isValidSort(value: string): value is PropertySortOption {
  return SORT_OPTION_KEYS.some(option => option.value === value);
}

function isValidPriceRange(value: string): value is PriceRangeKey {
  return PRICE_RANGE_OPTIONS.some(option => option.value === value);
}

export function parseBrowseSearchParams(
  params: RawSearchParams | URLSearchParams
): ParsedBrowseState {
  const get = (key: string) =>
    params instanceof URLSearchParams ? (params.get(key) ?? "") : readSingle(params[key]);

  const rawPrice = get("priceRange");
  const rawSort = get("sort");
  const rawPage = Number.parseInt(get("page"), 10);

  return {
    filters: {
      city: get("city"),
      projectStatus: get("projectStatus"),
      developer: get("developer"),
      priceRange: isValidPriceRange(rawPrice) ? rawPrice : "",
    },
    sortBy: isValidSort(rawSort) ? rawSort : "newest",
    page: Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1,
  };
}

export function buildPropertiesQueryParams(state: ParsedBrowseState): PropertiesQueryParams {
  const selectedRange = PRICE_RANGE_OPTIONS.find(
    option => option.value === state.filters.priceRange
  );

  return {
    Page: state.page,
    PageSize: PROPERTIES_PER_PAGE,
    City: state.filters.city || undefined,
    MinPrice: selectedRange?.min,
    MaxPrice: selectedRange?.max,
    ...(state.sortBy !== "newest" ? SORT_API_MAP[state.sortBy] : {}),
  };
}

export function serializeBrowseSearchParams(state: ParsedBrowseState): string {
  const next = new URLSearchParams();
  if (state.filters.city) next.set("city", state.filters.city);
  if (state.filters.priceRange) next.set("priceRange", state.filters.priceRange);
  if (state.sortBy !== "newest") next.set("sort", state.sortBy);
  if (state.page > 1) next.set("page", String(state.page));
  if (state.filters.projectStatus) next.set("projectStatus", state.filters.projectStatus);
  if (state.filters.developer) next.set("developer", state.filters.developer);

  const query = next.toString();
  return query ? `?${query}` : "";
}
