"use client";

import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useLogin } from "@/modules/auth/login/hooks/useLogin";
import type { LoginFormValues } from "@/modules/auth/login/types/login.types";
import { persistAuthSession } from "@/modules/auth/login/utils/authSession";
import { createLoginSchema } from "@/modules/auth/schema/authSchema";
import { parseApiError } from "@/shared/api/parseApiError";

const loginSchema = createLoginSchema();

const LOGIN_FIELD_MAP: Record<string, keyof LoginFormValues> = {
  email: "email",
  password: "password",
};

/** Manages login form state, Yup validation, submission, and API error mapping. */
export function useLoginForm() {
  const tAuth = useTranslations("auth");
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);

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
    setApiError(null);

    loginMutation.mutate(
      {
        email: values.email.trim(),
        password: values.password,
      },
      {
        onSuccess: (data) => {
          setApiError(null);
          persistAuthSession(data);
          toast.success(tAuth("success.login"));
          router.push("/");
          router.refresh();
        },
        onError: (error) => {
          if (isAxiosError(error) && error.response?.status === 401) {
            setApiError(tAuth("errors.invalidCredentials"));
            return;
          }

          const { fieldErrors, formMessage } = parseApiError<
            keyof LoginFormValues
          >(error, tAuth("errors.generic"), LOGIN_FIELD_MAP);

          for (const [field, message] of Object.entries(fieldErrors)) {
            if (message) {
              form.setError(field as keyof LoginFormValues, {
                type: "server",
                message,
              });
            }
          }

          setApiError(formMessage);
        },
      },
    );
  });

  return {
    form,
    getFieldError,
    onSubmit,
    isPending: loginMutation.isPending,
    apiError,
  };
}
