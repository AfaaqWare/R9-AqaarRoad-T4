"use client";

import { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { TokenService } from "@/services/tokenService";
import { queryKeys } from "@/shared/api/queryKeys";
import { useGetAllProperties } from "@/shared/hooks/useGetAllProperties";
import useAddFavorite from "@/shared/hooks/useAddFavorite";
import useRemoveFavorite from "@/shared/hooks/useRemoveFavorite";
import {
  buildPropertiesQueryParams,
  parseBrowseSearchParams,
  serializeBrowseSearchParams,
} from "../utils/searchParams";
import type { PropertySummary } from "@/shared/types/types";
import type { PropertyFilters, PropertySortOption, UsePropertiesResult } from "../types/types";

const EMPTY_PROPERTIES: PropertySummary[] = [];

export function useProperties(): UsePropertiesResult {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const urlState = useMemo(() => parseBrowseSearchParams(searchParams), [searchParams]);
  const [draftFilters, setDraftFilters] = useState<PropertyFilters>(urlState.filters);
  const [prevUrlFilters, setPrevUrlFilters] = useState<PropertyFilters>(urlState.filters);

  if (
    prevUrlFilters.city !== urlState.filters.city ||
    prevUrlFilters.projectStatus !== urlState.filters.projectStatus ||
    prevUrlFilters.developer !== urlState.filters.developer ||
    prevUrlFilters.priceRange !== urlState.filters.priceRange
  ) {
    setPrevUrlFilters(urlState.filters);
    setDraftFilters(urlState.filters);
  }

  const queryParams = useMemo(() => buildPropertiesQueryParams(urlState), [urlState]);
  const { data, isLoading, isError, refetch } = useGetAllProperties(queryParams);
  const { mutate: addFavorite } = useAddFavorite();
  const { mutate: removeFavorite } = useRemoveFavorite();

  const items = data?.items ?? EMPTY_PROPERTIES;

  const navigateWithState = useCallback(
    (nextState: typeof urlState) => {
      const qs = serializeBrowseSearchParams(nextState);
      router.push(`${pathname}${qs}`, { scroll: false });
    },
    [pathname, router]
  );

  const updateDraftFilter = useCallback(
    <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => {
      setDraftFilters(prev => ({ ...prev, [key]: value }));
    },
    []
  );

  const applyFilters = useCallback(() => {
    navigateWithState({ filters: draftFilters, sortBy: urlState.sortBy, page: 1 });
  }, [draftFilters, navigateWithState, urlState.sortBy]);

  const setSortBy = useCallback(
    (sortBy: PropertySortOption) => {
      navigateWithState({ filters: urlState.filters, sortBy, page: 1 });
    },
    [navigateWithState, urlState.filters]
  );

  const setCurrentPage = useCallback(
    (page: number) => {
      navigateWithState({ filters: urlState.filters, sortBy: urlState.sortBy, page });
    },
    [navigateWithState, urlState.filters, urlState.sortBy]
  );

  const toggleFavorite = useCallback(
    (propertyId: string) => {
      if (!TokenService.hasToken()) {
        router.push("/login");
        return;
      }

      const target = items.find(item => item.id === propertyId);
      const isCurrentlyFavorited = Boolean(target?.isFavorited);

      const onSuccess = () => {
        queryClient.invalidateQueries({ queryKey: queryKeys.properties.all });
      };
      const onError = (error: unknown) => {
        if (isAxiosError(error) && error.response?.status === 401) {
          TokenService.removeToken();
          router.push("/login");
        }
      };

      if (isCurrentlyFavorited) {
        removeFavorite(propertyId, { onSuccess, onError });
      } else {
        addFavorite(propertyId, { onSuccess, onError });
      }
    },
    [items, addFavorite, removeFavorite, queryClient, router]
  );

  const totalPages = Math.max(1, data?.totalPages ?? 1);
  const safeCurrentPage = Math.min(urlState.page, totalPages);

  return {
    properties: items,
    totalCount: data?.totalCount ?? 0,
    draftFilters,
    appliedFilters: urlState.filters,
    sortBy: urlState.sortBy,
    currentPage: safeCurrentPage,
    totalPages,
    isLoading,
    isError,
    refetch,
    updateDraftFilter,
    applyFilters,
    toggleFavorite,
    setSortBy,
    setCurrentPage,
  };
}
