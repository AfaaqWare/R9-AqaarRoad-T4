"use client";

import { getProfileApi } from "@/shared/api/getProfileApi";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import type { UserProfileDto } from "@/shared/types/types";

const PROFILE_STALE_TIME_MS = 5 * 60_000;

export const profileQueryKeys = {
  all: ["auth", "profile"] as const,
};

export function useGetProfile(enabled = true) {
  return useApiQuery<UserProfileDto>({
    queryKey: profileQueryKeys.all,
    queryFn: getProfileApi,
    options: {
      enabled,
      staleTime: PROFILE_STALE_TIME_MS,
    },
  });
}
