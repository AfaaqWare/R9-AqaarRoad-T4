import type {
  ListingPurpose,
  PropertyCategory,
  PropertyTypeOption,
} from "@/modules/properties/types/types";

export const ADD_PROPERTY_DRAFT_KEY = "addPropertyDraft";

export const LISTING_PURPOSES: readonly ListingPurpose[] = ["Sale", "Rent"];

export const PROPERTY_CATEGORIES: readonly PropertyCategory[] = [
  "properties",
  "projects",
];

export const PROPERTY_TYPES: readonly PropertyTypeOption[] = [
  // Properties
  {
    id: "a1000000-0000-0000-0000-000000000001",
    key: "apartment",
    category: "properties",
  },
  {
    id: "a1000000-0000-0000-0000-000000000002",
    key: "villa",
    category: "properties",
  },
  {
    id: "a1000000-0000-0000-0000-000000000003",
    key: "townhouse",
    category: "properties",
  },
  {
    id: "a1000000-0000-0000-0000-000000000004",
    key: "twinHouse",
    category: "properties",
  },
  {
    id: "a1000000-0000-0000-0000-000000000005",
    key: "duplex",
    category: "properties",
  },
  {
    id: "a1000000-0000-0000-0000-000000000006",
    key: "penthouse",
    category: "properties",
  },
  {
    id: "a1000000-0000-0000-0000-000000000007",
    key: "chalet",
    category: "properties",
  },
  {
    id: "a1000000-0000-0000-0000-000000000012",
    key: "house",
    category: "properties",
  },
  // Projects
  {
    id: "a1000000-0000-0000-0000-000000000008",
    key: "studio",
    category: "projects",
  },
  {
    id: "a1000000-0000-0000-0000-000000000009",
    key: "land",
    category: "projects",
  },
  {
    id: "a1000000-0000-0000-0000-000000000010",
    key: "office",
    category: "projects",
  },
  {
    id: "a1000000-0000-0000-0000-000000000011",
    key: "shop",
    category: "projects",
  },
  {
    id: "a1000000-0000-0000-0000-000000000013",
    key: "commercial",
    category: "projects",
  },
];

export function findPropertyCategoryById(id: string): PropertyCategory | "" {
  return PROPERTY_TYPES.find((item) => item.id === id)?.category ?? "";
}
