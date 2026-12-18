"use client";

import { loginUser } from "@/modules/auth/login/api/loginApi";
import type {
  LoginRequestDto,
  LoginResponseDto,
} from "@/modules/auth/login/types/login.types";
import { useApiMutation } from "@/shared/hooks/useApiMutation";

/** React Query mutation hook for submitting a user login request. */
export function useLogin() {
  return useApiMutation<LoginRequestDto, LoginResponseDto, unknown>({
    mutationFn: loginUser,
  });
}
