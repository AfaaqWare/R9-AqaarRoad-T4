import { PropertiesQueryParams } from "../types/types";

export const queryKeys = {
  auth: {
    all: ["auth"] as const,
    profile: () => [...queryKeys.auth.all, "profile"] as const,
  },
  properties: {
    all: ["properties"] as const,
    list: (params: PropertiesQueryParams) => [...queryKeys.properties.all, "list", params] as const,
    detail: (id: string) => [...queryKeys.properties.all, "detail", id] as const,
  },
} as const;
