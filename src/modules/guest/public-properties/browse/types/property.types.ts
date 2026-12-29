import type {
  PaginatedResponse,
  PropertyBase,
  PropertyCardData,
} from "@/shared/types/types";
import { FEATURED_PROPERTIES_FALLBACK_IMAGE } from "../data/featuredProperties.data";

export interface ListPropertiesParams {
  page?: number;
  pageSize?: number;
}

export interface PropertySummaryDto extends PropertyBase {
  id: string;
  isFavorited?: boolean;
  isVerified?: boolean;
}

export type PagedResultDtoOfPropertySummaryDto =
  PaginatedResponse<PropertySummaryDto>;

export function mapPropertyToCardData(
  item: PropertySummaryDto,
): PropertyCardData {
  return {
    id: item.id,
    title: item.title ?? "",
    price: item.price ?? 0,
    currency: item.currency ?? "EGP",
    areaSize: item.areaSize ?? 0,
    bedroomsCount: item.bedroomsCount ?? 0,
    bathroomsCount: item.bathroomsCount ?? 0,
    primaryImage: item.primaryImage ?? FEATURED_PROPERTIES_FALLBACK_IMAGE,
    state: item.state || item.city || "",
    isFavorited: Boolean(item.isFavorited),
    isVerified: Boolean(item.isVerified),
  };
}