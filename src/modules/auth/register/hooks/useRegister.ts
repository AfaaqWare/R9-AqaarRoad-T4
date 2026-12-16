"use client";

import { registerUser } from "@/modules/auth/register/api/registerUser";
import type {
  RegisterRequestDto,
  RegisterResponseDto,
} from "@/modules/auth/types/auth.types";
import { useApiMutation } from "@/shared/hooks/useApiMutation";

/** React Query mutation hook for submitting a user registration request. */
export function useRegister() {
  return useApiMutation<RegisterRequestDto, RegisterResponseDto, unknown>({
    mutationFn: registerUser,
  });
}
