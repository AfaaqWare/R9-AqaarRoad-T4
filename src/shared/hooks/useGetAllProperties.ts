"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getAllPropertiesApi } from "@/shared/api/getAllProperiesApi";
import { queryKeys } from "../api/queryKeys";
import type { PropertiesQueryParams, PropertiesResponse } from "@/shared/types/types";

export function useGetAllProperties(params: PropertiesQueryParams) {
  return useApiQuery<PropertiesResponse>({
    queryKey: queryKeys.properties.list(params),
    queryFn: () => getAllPropertiesApi(params),
    options: {
      placeholderData: keepPreviousData,
    },
  });
}
