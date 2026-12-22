import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getAllPropertiesApi } from "../api/getAllPropertiesApi";
import type { PropertiesResponse } from "../types/types";

export function useGetAllProperties(page: number, pageSize: number) {
  return useApiQuery<PropertiesResponse>({
    queryKey: ["properties", page, pageSize],
    queryFn: () => getAllPropertiesApi({ page, pageSize }),
  });
}
