import apiClient from "@/services/ApiClient";
import type { PropertiesQueryParams, PropertiesResponse } from "@/shared/types/types";

export async function getAllPropertiesApi(
  params: PropertiesQueryParams = {},
  locale?: string
): Promise<PropertiesResponse> {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== "")
  );

  return apiClient.get<PropertiesResponse>(
    "/api/Properties",
    cleanParams,
    locale ? { headers: { "Accept-Language": locale } } : undefined
  );
}
