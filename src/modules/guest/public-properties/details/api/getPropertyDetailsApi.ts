import apiClient from "@/services/ApiClient";
import type { PropertyDetailsResponse } from "../types/propertyDetails.types";

export async function getPropertyDetailsApi(
  id: string,
  locale?: string
): Promise<PropertyDetailsResponse> {
  return apiClient.get<PropertyDetailsResponse>(
    `/api/Properties/${id}`,
    undefined,
    locale ? { headers: { "Accept-Language": locale } } : undefined
  );
}
