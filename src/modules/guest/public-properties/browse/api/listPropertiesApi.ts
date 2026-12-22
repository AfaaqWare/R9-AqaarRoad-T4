import apiClient from "@/services/ApiClient";
import type { PropertyCardData } from "@/shared/types/types";
import {
  mapPropertyToCardData,
  type ListPropertiesParams,
  type ListPropertiesResponse,
  type RawPropertyItem,
} from "../types/property.types";

/**
 * TODO: Confirm exact GET List Properties endpoint path and pagination query params
 * (e.g. `/api/properties` vs `/api/v1/properties`, `pageSize` vs `limit`).
 */
export const LIST_PROPERTIES_ENDPOINT = "/api/properties";

function extractPropertyItems(response: ListPropertiesResponse): RawPropertyItem[] {
  if (Array.isArray(response)) return response;
  if ("items" in response && Array.isArray(response.items)) return response.items;
  if ("data" in response && Array.isArray(response.data)) return response.data;
  return [];
}

export async function listPropertiesApi(
  params: ListPropertiesParams = { page: 1, pageSize: 10 },
): Promise<PropertyCardData[]> {
  const response = await apiClient.get<ListPropertiesResponse>(
    LIST_PROPERTIES_ENDPOINT,
    params as Record<string, unknown>,
  );

  return extractPropertyItems(response).slice(0, 10).map(mapPropertyToCardData);
}
