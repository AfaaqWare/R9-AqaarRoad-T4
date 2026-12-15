"use client";

import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { useRegister } from "@/modules/auth/register/hooks/useRegister";
import { createRegisterSchema } from "@/modules/auth/schema/authSchema";
import type {
  RegisterFormValues,
  UseRegisterOptions,
} from "@/modules/auth/types/auth.types";
import { parseApiError } from "@/shared/api/parseApiError";

const registerSchema = createRegisterSchema();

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
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const [dialCode, setDialCode] = useState("+20");

  const form = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema),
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

  const { errors } = form.formState;

  function getFieldError(field: keyof RegisterFormValues): string | undefined {
    const fieldError = errors[field];
    if (!fieldError?.message) return undefined;
    if (fieldError.type === "server") return fieldError.message;

    const translationKey = `validation.${fieldError.message}`;
    return tAuth.has(translationKey)
      ? tAuth(translationKey)
      : fieldError.message;
  }

  const registerMutation = useRegister();

  const onSubmit = form.handleSubmit((values) => {
    setApiError(null);
    // Exclude client-only terms checkbox and prepend active dial code if not already present.
    const { acceptTerms: _acceptTerms, phoneNumber, ...rest } = values;
    void _acceptTerms;
    const trimmedPhone = phoneNumber.trim();
    const formattedPhone = trimmedPhone.startsWith("+")
      ? trimmedPhone
      : `${dialCode}${trimmedPhone}`;

    registerMutation.mutate(
      { ...rest, phoneNumber: formattedPhone },
      {
      onSuccess: (data) => {
        setApiError(null);
        onSuccess?.(data);
        router.replace(
          `/otp-verification?email=${encodeURIComponent(data.email)}`,
        );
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
    getFieldError,
    setDialCode,
    onSubmit,
    registerMutation,
    isPending: registerMutation.isPending,
    isSuccess: registerMutation.isSuccess,
    data: registerMutation.data,
    apiError,
    clearApiError: () => setApiError(null),
  };
}
