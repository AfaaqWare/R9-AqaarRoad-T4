import { PropertiesQueryParams } from "../types/types";

export const queryKeys = {
  properties: {
    all: ["properties"] as const,
    list: (params: PropertiesQueryParams) => [...queryKeys.properties.all, "list", params] as const,
    detail: (id: string) => [...queryKeys.properties.all, "detail", id] as const,
  },
} as const;
