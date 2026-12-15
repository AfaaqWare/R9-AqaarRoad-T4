"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { authService } from "../services/authService";
import type {
  ForgotPasswordRequestDto,
  LoginRequestDto,
  LoginResponseDto,
  RegisterRequestDto,
  RegisterResponseDto,
  ResetPasswordRequestDto,
} from "../types/types";
import { parseAuthError, persistAuthSession } from "../utils/authHelpers";

export function useRegistrationRoles() {
  return useQuery<string[]>({
    queryKey: ["auth", "registration-roles"],
    queryFn: () => authService.getRegistrationRoles(),
    initialData: ["Buyer"],
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

export function useLoginMutation() {
  const router = useRouter();
  const t = useTranslations("auth");

  return useMutation<LoginResponseDto, unknown, LoginRequestDto>({
    mutationFn: (payload: LoginRequestDto) => authService.login(payload),
    onSuccess: (data: LoginResponseDto) => {
      persistAuthSession(data);
      toast.success(t("success.login"));
      router.push("/");
      router.refresh();
    },
    onError: (error: unknown) => {
      const parsed = parseAuthError(error, t("errors.generic"));
      const msg =
        parsed.status === 401 ? t("errors.invalidCredentials") : parsed.message;
      toast.error(msg);
    },
  });
}

export function useRegisterMutation() {
  const router = useRouter();
  const t = useTranslations("auth");

  return useMutation<RegisterResponseDto, unknown, RegisterRequestDto>({
    mutationFn: (payload: RegisterRequestDto) => authService.register(payload),
    onSuccess: (data: RegisterResponseDto) => {
      toast.success(data.message || t("success.register"));
      router.push("/login");
    },
    onError: (error: unknown) => {
      const parsed = parseAuthError(error, t("errors.generic"));
      const msg =
        parsed.status === 409 ? t("errors.conflict") : parsed.message;
      toast.error(msg);
    },
  });
}

export function useForgetPasswordMutation() {
  const t = useTranslations("auth");

  return useMutation<unknown, unknown, ForgotPasswordRequestDto>({
    mutationFn: (payload: ForgotPasswordRequestDto) =>
      authService.forgetPassword(payload),
    onSuccess: () => {
      toast.success(t("forgotPassword.successMessage"));
    },
    onError: (error: unknown) => {
      const parsed = parseAuthError(error, t("errors.generic"));
      const msg =
        parsed.status === 429 ? t("errors.tooManyRequests") : parsed.message;
      toast.error(msg);
    },
  });
}

export function useResetPasswordMutation() {
  const t = useTranslations("auth");

  return useMutation<unknown, unknown, ResetPasswordRequestDto>({
    mutationFn: (payload: ResetPasswordRequestDto) =>
      authService.resetPassword(payload),
    onSuccess: () => {
      toast.success(t("forgotPassword.resetSuccess"));
    },
    onError: (error: unknown) => {
      const parsed = parseAuthError(error, t("errors.generic"));
      const msg =
        parsed.status === 429 ? t("errors.tooManyRequests") : parsed.message;
      toast.error(msg);
    },
  });
}
