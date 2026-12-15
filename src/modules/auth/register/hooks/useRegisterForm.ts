"use client";

import { useMemo, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { useRegister } from "@/modules/auth/register/hooks/useRegister";
import { createRegisterSchema } from "@/modules/auth/schema/authSchema";
import type {
  RegisterFormValues,
  RegisterValidationKey,
  UseRegisterOptions,
} from "@/modules/auth/types/auth.types";
import { parseApiError } from "@/shared/api/parseApiError";

// Maps case-insensitive ASP.NET Core DTO keys to RegisterFormValues field names.
const REGISTER_FIELD_MAP: Record<string, keyof RegisterFormValues> = {
  username: "userName",
  email: "email",
  password: "password",
  confirmpassword: "confirmPassword",
  firstname: "firstName",
  lastname: "lastName",
  phonenumber: "phoneNumber",
  nationalid: "nationalId",
  role: "role",
};

/** Manages registration form state, Yup validation, submission, and API error mapping. */
export function useRegisterForm({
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

  const registerMutation = useRegister();

  const onSubmit = form.handleSubmit((values) => {
    setApiError(null);
    // Exclude client-only terms checkbox before sending RegisterRequestDto.
    const { acceptTerms: _acceptTerms, ...payload } = values;
    void _acceptTerms;

    registerMutation.mutate(payload, {
      onSuccess: (data) => {
        setApiError(null);
        onSuccess?.(data);
      },
      onError: (error) => {
        const { fieldErrors, formMessage } = parseApiError<
          keyof RegisterFormValues
        >(error, tAuth("register.errors.generic"), REGISTER_FIELD_MAP);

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
    });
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
