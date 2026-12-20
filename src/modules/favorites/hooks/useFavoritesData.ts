
 import { useMemo } from "react";

import type {
  UseFavoritesResult,
  FavoritesFilter,
  FavoriteProperty,
} from "@/modules/user/favorites/types/types";

import useGetAllFavorites from "./useGetAllFavorites";
import useRemoveFavorite from "@/shared/hooks/useRemoveFavorite";

const EMPTY_FAVORITES: FavoriteProperty[] = [];

export function useFavorites(
  filter: FavoritesFilter,
  page: number,
  pageSize: number
): UseFavoritesResult {
  const { data, isLoading, isError } = useGetAllFavorites(
    page,
    pageSize
  );

  const { mutate: remove, isPending: isRemoving } =
    useRemoveFavorite();

  const favorites = data?.items ?? EMPTY_FAVORITES;

  const filteredFavorites = useMemo(() => {
    if (filter === "all") return favorites;

    return favorites.filter(
      (property) =>
        property.propertyType.toLowerCase() === filter
    );
  }, [favorites, filter]);

  return {
    favorites,
    filteredFavorites,
    isLoading,
    isError,
    remove,
    isRemoving,
    currentPage: data?.page ?? page,
    totalPages: data?.totalPages ?? 0,
  };
}