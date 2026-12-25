import type { PropertyTypeDto } from "@/modules/properties/types/types";
import apiClient from "@/services/ApiClient";

/** Fetches active property types from GET /api/PropertyTypes/active. */
export async function getActivePropertyTypesApi(): Promise<PropertyTypeDto[]> {
  return apiClient.get<PropertyTypeDto[]>("/api/PropertyTypes/active");
}
