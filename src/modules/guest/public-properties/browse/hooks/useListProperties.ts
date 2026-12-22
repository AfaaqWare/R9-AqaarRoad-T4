"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { listPropertiesApi } from "../api/listPropertiesApi";
import type { ListPropertiesParams } from "../types/property.types";

export function useListProperties(
  params: ListPropertiesParams = { page: 1, pageSize: 10 },
) {
  return useApiQuery({
    queryKey: ["public-properties", "featured", params],
    queryFn: () => listPropertiesApi(params),
  });
}
