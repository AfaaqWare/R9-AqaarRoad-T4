import type { AxiosRequestConfig } from "axios";
import apiClient from "@/services/ApiClient";
import type { PropertiesQueryParams, PropertiesResponse } from "@/shared/types/types";

export async function getAllPropertiesApi(
  params: PropertiesQueryParams = {},
  locale?: string,
  config?: AxiosRequestConfig
): Promise<PropertiesResponse> {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== "")
  );

  const headers = {
    ...(locale ? { "Accept-Language": locale } : {}),
    ...config?.headers,
  };

  return apiClient.get<PropertiesResponse>(
    "/api/Properties",
    cleanParams,
    Object.keys(headers).length > 0 || config ? { ...config, headers } : undefined
  );
}
