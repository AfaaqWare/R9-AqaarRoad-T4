"use client";

import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useLogin } from "@/modules/auth/login/hooks/useLogin";
import type { LoginFormValues } from "@/modules/auth/types/login.types";
import { persistAuthSession } from "@/modules/auth/login/utils/authSession";
import { createLoginSchema } from "@/modules/auth/schema/authSchema";
import { parseApiError } from "@/shared/api/parseApiError";

const loginSchema = createLoginSchema();

const LOGIN_FIELD_MAP: Record<string, keyof LoginFormValues> = {
  email: "email",
  password: "password",
};

type ApiErrorState =
  | { type: "key"; key: "errors.generic" | "errors.invalidCredentials" }
  | { type: "raw"; message: string }
  | null;

const GENERIC_FALLBACK_SENTINEL = "__AUTH_GENERIC_ERROR__";

/** Manages login form state, Yup validation, submission, and API error mapping. */
export function useLoginForm() {
  const tAuth = useTranslations("auth");
  const router = useRouter();
  const [apiErrorState, setApiErrorState] = useState<ApiErrorState>(null);

  const form = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { errors } = form.formState;

  function getFieldError(field: keyof LoginFormValues): string | undefined {
    const fieldError = errors[field];
    if (!fieldError?.message) return undefined;
    if (fieldError.type === "server") return fieldError.message;

    const translationKey = `validation.${fieldError.message}`;
    return tAuth.has(translationKey)
      ? tAuth(translationKey)
      : fieldError.message;
  }

  const loginMutation = useLogin();

  const onSubmit = form.handleSubmit((values) => {
    setApiErrorState(null);

    loginMutation.mutate(
      {
        email: values.email.trim(),
        password: values.password,
      },
      {
        onSuccess: (data) => {
          setApiErrorState(null);
          persistAuthSession(data);
          toast.success(tAuth("success.login"));
          router.push("/");
          router.refresh();
        },
        onError: (error) => {
          if (isAxiosError(error) && error.response?.status === 401) {
            setApiErrorState({ type: "key", key: "errors.invalidCredentials" });
            return;
          }

          const { fieldErrors, formMessage } = parseApiError<
            keyof LoginFormValues
          >(error, GENERIC_FALLBACK_SENTINEL, LOGIN_FIELD_MAP);

          for (const [field, message] of Object.entries(fieldErrors)) {
            if (message) {
              form.setError(field as keyof LoginFormValues, {
                type: "server",
                message,
              });
            }
          }

          setApiErrorState(
            formMessage === null
              ? null
              : formMessage === GENERIC_FALLBACK_SENTINEL
                ? { type: "key", key: "errors.generic" }
                : { type: "raw", message: formMessage },
          );
        },
      },
    );
  });

  const apiError =
    apiErrorState === null
      ? null
      : apiErrorState.type === "key"
        ? tAuth(apiErrorState.key)
        : apiErrorState.message;

  return {
    form,
    getFieldError,
    onSubmit,
    isPending: loginMutation.isPending,
    apiError,
  };
}
