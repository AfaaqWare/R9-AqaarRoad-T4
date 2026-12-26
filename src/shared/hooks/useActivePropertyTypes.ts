"use client";

import type { PropertyTypeDto } from "@/shared/types/properties.type";
import { getActivePropertyTypesApi } from "@/shared/api/getActivePropertyTypesApi";
import { useApiQuery } from "@/shared/hooks/useApiQuery";

export function useActivePropertyTypes() {
  return useApiQuery<PropertyTypeDto[]>({
    queryKey: ["propertyTypes", "active"],
    queryFn: getActivePropertyTypesApi,
    options: {
      staleTime: 5 * 60 * 1000,
    },
  });
}
