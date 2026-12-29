"use client";

import { getMyProfileApi } from "@/modules/appointments/api/getMyProfileApi";
import type { UserProfileDto } from "@/modules/appointments/types/types";
import { TokenService } from "@/services/tokenService";
import { useApiQuery } from "@/shared/hooks/useApiQuery";

export function useMyProfile() {
  return useApiQuery<UserProfileDto>({
    queryKey: ["auth", "profile"],
    queryFn: getMyProfileApi,
    options: {
      enabled: Boolean(TokenService.getToken()),
      staleTime: 5 * 60 * 1000,
    },
  });
}
