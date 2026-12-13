"use client";

import { useMemo, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import type {
  RegisterFormValues,
  RegisterRequestDto,
  RegisterResponseDto,
  UseRegisterOptions,
} from "@/modules/auth/types/auth.types";
import {
  parseRegisterApiError,
  registerUser,
} from "@/modules/auth/utils/authService";
import {
  createRegisterSchema,
  type RegisterValidationKey,
} from "@/modules/auth/utils/registerSchema";
import { useApiMutation } from "@/shared/hooks/useApiMutation";

/** Manages registration form state, Yup validation, API mutation, and error mapping. */
export function useRegister({
  defaultRole = "buyer",
  onSuccess,
}: UseRegisterOptions = {}) {
  const tAuth = useTranslations("auth");
  const [apiError, setApiError] = useState<string | null>(null);

  const schema = useMemo(
    () =>
      createRegisterSchema((key: RegisterValidationKey) =>
        tAuth(`validation.${key}`),
      ),
    [tAuth],
  );

  const form = useForm<RegisterFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      userName: "",
      email: "",
      phoneNumber: "",
      nationalId: "",
      password: "",
      confirmPassword: "",
      role: defaultRole,
      acceptTerms: false,
    },
    mode: "onTouched",
  });

  const registerMutation = useApiMutation<
    RegisterRequestDto,
    RegisterResponseDto,
    unknown
  >({
    mutationFn: registerUser,
    options: {
      onSuccess: (data) => {
        setApiError(null);
        onSuccess?.(data);
      },
      onError: (error) => {
        const { fieldErrors, formMessage } = parseRegisterApiError(
          error,
          tAuth("register.errors.generic"),
        );

        for (const [field, message] of Object.entries(fieldErrors)) {
          if (message) {
            form.setError(field as keyof RegisterFormValues, {
              type: "server",
              message,
            });
          }
        }

        setApiError(formMessage);
      },
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    setApiError(null);
    // Exclude client-only terms checkbox before sending RegisterRequestDto.
    const { acceptTerms: _acceptTerms, ...payload } = values;
    void _acceptTerms;
    registerMutation.mutate(payload);
  });

  return {
    form,
    onSubmit,
    registerMutation,
    isPending: registerMutation.isPending,
    isSuccess: registerMutation.isSuccess,
    data: registerMutation.data,
    apiError,
    clearApiError: () => setApiError(null),
  };
}
