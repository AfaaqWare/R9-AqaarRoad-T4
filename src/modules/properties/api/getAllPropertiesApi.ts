import apiClient from "@/services/ApiClient";
import type { PropertiesResponse } from "../types/types";

export interface GetAllPropertiesParams {
  page: number;
  pageSize: number;
}

export async function getAllPropertiesApi({
  page,
  pageSize,
}: GetAllPropertiesParams): Promise<PropertiesResponse> {
  return apiClient.get<PropertiesResponse>("/api/Properties", {
    page,
    pageSize,
  });
}
