
import apiClient from "@/services/ApiClient";
import { AddFavoriteResponse } from "../types/types";

export async function addFavoriteApi(
  propertyId: string
): Promise<AddFavoriteResponse> {
  return apiClient.post<AddFavoriteResponse>(
    `/api/Favorites/${propertyId}`
  );
}
