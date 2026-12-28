"use client";

import { logoutUser } from "@/modules/auth/api/logoutApi";
import type { LogoutRequestDto } from "@/modules/auth/types/logout.types";
import { useApiMutation } from "@/shared/hooks/useApiMutation";

/** React Query mutation hook for logging the current user out. */
export function useLogout() {
  return useApiMutation<LogoutRequestDto, void, unknown>({
    mutationFn: logoutUser,
  });
}
