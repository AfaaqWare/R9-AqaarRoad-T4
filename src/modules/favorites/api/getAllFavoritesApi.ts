
import apiClient from "@/services/ApiClient";
import type { FavoritesResponse } from "../types/types";

type GetAllFavoritesParams = {
  page: number;
  pageSize: number;
};

async function getAllFavoritesApi({
  page,
  pageSize,
}: GetAllFavoritesParams) {
  const response = await apiClient.get<FavoritesResponse>(
    "/api/Favorites",
    {
      params: {
        page,
        pageSize,
      },
    }
  );

  return response;
}

export default getAllFavoritesApi;