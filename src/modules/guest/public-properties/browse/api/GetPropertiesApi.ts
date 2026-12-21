import apiClient from "@/services/ApiClient";
import { PropertiesResponse } from "../../../types/types";

async function getPropertiesApi(propertyTypeId: string) {
  const response = await apiClient.get<PropertiesResponse>("/api/Properties", {
    Page: 1,
    PageSize: 100,
    PropertyTypeId: propertyTypeId,
  });

  return response;
}

export default getPropertiesApi;