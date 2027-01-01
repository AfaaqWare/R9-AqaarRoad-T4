"use client";

import { useLocale } from "next-intl";
import { queryKeys } from "@/shared/api/queryKeys";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getPropertyDetailsApi } from "../api/getPropertyDetailsApi";
import type { PropertyDetailsResponse } from "../types/propertyDetails.types";

export function usePropertyDetails(id: string) {
  const locale = useLocale();

  return useApiQuery<PropertyDetailsResponse>({
    queryKey: queryKeys.properties.detail(id),
    queryFn: () => getPropertyDetailsApi(id, locale),
  });
}
