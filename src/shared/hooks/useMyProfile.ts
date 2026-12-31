"use client";

import { TokenService } from "@/services/tokenService";
import { getMyProfileApi } from "@/shared/api/getMyProfileApi";
import { queryKeys } from "@/shared/api/queryKeys";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import type { UserProfileDto } from "@/shared/types/types";

export function useMyProfile() {
  return useApiQuery<UserProfileDto>({
    queryKey: queryKeys.auth.profile(),
    queryFn: getMyProfileApi,
    options: {
      enabled: Boolean(TokenService.getToken()),
      staleTime: 5 * 60 * 1000,
    },
  });
}
