import apiClient from "@/services/ApiClient";
import type { PropertyCardData } from "@/shared/types/types";
import { FEATURED_PROPERTIES_QUERY_PARAMS } from "../data/featuredProperties.data";
import {
  mapPropertyToCardData,
  type ListPropertiesParams,
  type PagedResultDtoOfPropertySummaryDto,
} from "../types/property.types";

export const LIST_PROPERTIES_ENDPOINT = "/api/Properties";

export async function listPropertiesApi(
  params: ListPropertiesParams = FEATURED_PROPERTIES_QUERY_PARAMS,
): Promise<PropertyCardData[]> {
  const response = await apiClient.get<PagedResultDtoOfPropertySummaryDto>(
    LIST_PROPERTIES_ENDPOINT,
    params as Record<string, unknown>,
  );

  return response.items.map(mapPropertyToCardData);
}