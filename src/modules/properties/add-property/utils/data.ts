import type {
  PropertyCategory,
  PropertyTypeDto,
  PropertyTypeKey,
  PropertyTypeOption,
} from "@/modules/properties/types/types";
import type { ListingPurpose } from "@/shared/types/types";

export const ADD_PROPERTY_DRAFT_KEY = "addPropertyDraft";

export const LISTING_PURPOSES: readonly ListingPurpose[] = ["Sale", "Rent"];

export const PROPERTY_CATEGORIES: readonly PropertyCategory[] = [
  "properties",
  "projects",
];

export const DEFAULT_PROPERTY_TYPE_ICON = "🏢";

export const PROPERTY_TYPE_ICONS: Readonly<Record<PropertyTypeKey, string>> = {
  apartment: "🏢",
  villa: "🏡",
  townhouse: "🏘️",
  twinHouse: "🏨",
  duplex: "🏙️",
  penthouse: "🌆",
  chalet: "🏖️",
  house: "🏠",
  studio: "🛏️",
  land: "🗺️",
  office: "🏛️",
  shop: "🏪",
  commercial: "🏬",
};

const PROPERTY_TYPE_NAME_MAP: Readonly<Record<string, PropertyTypeKey>> = {
  apartment: "apartment",
  villa: "villa",
  townhouse: "townhouse",
  twinhouse: "twinHouse",
  duplex: "duplex",
  penthouse: "penthouse",
  chalet: "chalet",
  house: "house",
  studio: "studio",
  land: "land",
  office: "office",
  shop: "shop",
  commercial: "commercial",
};

function normalizePropertyTypeName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** Maps a backend PropertyTypeDto to a UI option keyed by normalized name and isResidential. */
export function mapPropertyTypeDto(dto: PropertyTypeDto): PropertyTypeOption {
  const normalized = normalizePropertyTypeName(dto.name);
  return {
    id: dto.id,
    name: dto.name,
    key: PROPERTY_TYPE_NAME_MAP[normalized] ?? null,
    category: dto.isResidential ? "properties" : "projects",
  };
}

export function findPropertyCategoryById(
  types: readonly PropertyTypeOption[],
  id: string,
): PropertyCategory | "" {
  return types.find((item) => item.id === id)?.category ?? "";
}
