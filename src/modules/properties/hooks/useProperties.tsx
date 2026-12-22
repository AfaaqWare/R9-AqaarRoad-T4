"use client";

import { useCallback, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import useAddFavorite from "@/shared/hooks/useAddFavorite";
import useRemoveFavorite from "@/shared/hooks/useRemoveFavorite";
import { INITIAL_PROPERTY_FILTERS, PRICE_RANGE_OPTIONS, PROPERTIES_PER_PAGE } from "../utils/data";
import { useGetAllProperties } from "./useGetAllProperties";
import type {
  PropertyFilters,
  PropertyListingItem,
  PropertySortOption,
  UsePropertiesResult,
} from "../types/types";
import { TokenService } from "@/services/tokenService";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";

const EMPTY_PROPERTIES: PropertyListingItem[] = [];

export function useProperties(): UsePropertiesResult {
  const [draftFilters, setDraftFilters] = useState<PropertyFilters>(INITIAL_PROPERTY_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState<PropertyFilters>(INITIAL_PROPERTY_FILTERS);
  const [sortBy, setSortByState] = useState<PropertySortOption>("newest");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data, isLoading, isError, refetch } = useGetAllProperties(
    currentPage,
    PROPERTIES_PER_PAGE
  );

  const { mutate: addFavorite } = useAddFavorite();
  const { mutate: removeFavorite } = useRemoveFavorite();

  const items = data?.items ?? EMPTY_PROPERTIES;

  const updateDraftFilter = useCallback(
    <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => {
      setDraftFilters(prev => ({ ...prev, [key]: value }));
    },
    []
  );

  const applyFilters = useCallback(() => {
    setAppliedFilters(draftFilters);
    setCurrentPage(1);
  }, [draftFilters]);

  const setSortBy = useCallback((nextSort: PropertySortOption) => {
    setSortByState(nextSort);
    setCurrentPage(1);
  }, []);

  const toggleFavorite = useCallback(
    (propertyId: string) => {
      const onError = (error: unknown) => {
        if (isAxiosError(error) && error.response?.status === 401) {
          TokenService.removeToken();
          router.push("/login");
        }
      };

      if (!TokenService.hasToken()) {
        router.push("/login");
        return;
      }

      const target = items.find(item => item.id === propertyId);
      const isCurrentlyFavorited = Boolean(target?.isFavorited);

      const onSuccess = () => {
        queryClient.invalidateQueries({ queryKey: ["properties"] });
      };

      if (isCurrentlyFavorited) {
        removeFavorite(propertyId, { onSuccess, onError });
      } else {
        addFavorite(propertyId, { onSuccess, onError });
      }
    },
    [items, addFavorite, removeFavorite, queryClient, router]
  );

  const filteredAndSortedProperties = useMemo(() => {
    const selectedRange = PRICE_RANGE_OPTIONS.find(
      option => option.value === appliedFilters.priceRange
    );

    const filtered = items.filter(property => {
      if (appliedFilters.city && property.city !== appliedFilters.city) return false;
      if (appliedFilters.projectStatus && property.status !== appliedFilters.projectStatus) {
        return false;
      }
      if (selectedRange) {
        if (selectedRange.min !== undefined && property.price < selectedRange.min) return false;
        if (selectedRange.max !== undefined && property.price > selectedRange.max) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price_asc":
          return a.price - b.price;
        case "price_desc":
          return b.price - a.price;
        case "area_desc":
          return b.areaSize - a.areaSize;
        case "newest":
        default:
          return new Date(b.publishedAtUtc).getTime() - new Date(a.publishedAtUtc).getTime();
      }
    });
  }, [items, appliedFilters, sortBy]);

  const isFiltered =
    Boolean(appliedFilters.city) ||
    Boolean(appliedFilters.projectStatus) ||
    Boolean(appliedFilters.developer) ||
    Boolean(appliedFilters.priceRange);

  return {
    properties: filteredAndSortedProperties,
    totalCount: isFiltered ? filteredAndSortedProperties.length : (data?.totalCount ?? 0),
    draftFilters,
    appliedFilters,
    sortBy,
    currentPage: data?.page ?? currentPage,
    totalPages: data?.totalPages ?? 1,
    isFiltered,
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
