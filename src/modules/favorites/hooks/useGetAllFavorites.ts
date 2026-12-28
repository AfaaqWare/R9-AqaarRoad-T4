
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import type { FavoritesResponse } from "../types/types";
import getAllFavoritesApi from "../api/getAllFavoritesApi";

const useGetAllFavorites = (
  page: number,
  pageSize: number
) => {
  return useApiQuery<FavoritesResponse>({
    queryKey: ["favorites", page, pageSize],
    queryFn: () => getAllFavoritesApi({ page, pageSize }),
  });
};

export default useGetAllFavorites;