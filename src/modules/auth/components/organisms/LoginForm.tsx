"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/lib/utils";
import { useLoginMutation } from "../../hooks/useAuthMutations";
import { parseAuthError } from "../../utils/authHelpers";
import { AuthFieldError } from "../atoms/AuthFieldError";
import { PasswordInput } from "../atoms/PasswordInput";
import { ForgotPasswordDialog } from "../molecules/ForgotPasswordDialog";

interface LoginFormValues {
  email: string;
  password: string;
}

export function LoginForm() {
  const t = useTranslations("auth");
  const [forgotOpen, setForgotOpen] = useState(false);
  const loginMutation = useLoginMutation();

  const schema: yup.ObjectSchema<LoginFormValues> = yup
    .object({
      email: yup
        .string()
        .trim()
        .required(t("validation.emailRequired"))
        .email(t("validation.emailInvalid")),
      password: yup
        .string()
        .required(t("validation.passwordRequired"))
        .min(6, t("validation.passwordMinLogin")),
    })
    .required();

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await loginMutation.mutateAsync({
        email: values.email.trim(),
        password: values.password,
      });
    } catch (error: unknown) {
      const parsed = parseAuthError(error, t("errors.generic"));
      for (const [field, message] of Object.entries(parsed.fieldErrors)) {
        if (field === "email" || field === "password") {
          setError(field, { type: "server", message });
        }
      }
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="w-full space-y-5"
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-email"
            className="ds-text-primary text-start text-sm font-medium"
          >
            {t("login.emailLabel")}
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder={t("login.emailPlaceholder")}
            aria-invalid={Boolean(errors.email)}
            className={cn(
              "ds-bg-form ds-border-alt focus:ds-border-focus h-12 w-full rounded-lg border px-3.5 text-sm focus:outline-none",
              errors.email && "border-destructive",
            )}
            {...register("email")}
          />
          <AuthFieldError message={errors.email?.message} />
        </div>

        <div className="space-y-2">
          <PasswordInput
            label={t("login.passwordLabel")}
            autoComplete="current-password"
            showLabel={t("login.showPassword")}
            hideLabel={t("login.hidePassword")}
            error={errors.password?.message}
            {...register("password")}
          />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setForgotOpen(true)}
              className="ds-text-secondary hover:ds-text-primary ds-transition-fast text-xs font-medium underline-offset-4 hover:underline"
            >
              {t("login.forgotPassword")}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          disabled={loginMutation.isPending}
          className="ds-bg-secondary text-secondary-foreground ds-shadow-sm h-12 w-full rounded-lg text-sm font-extrabold"
        >
          {loginMutation.isPending
            ? t("login.submitting")
            : t("login.submit")}
        </Button>

        <div className="space-y-2 pt-2 text-center">
          <p className="ds-text-primary text-sm font-medium">
            {t("login.noAccountPrompt")}{" "}
            <Link
              href="/register"
              className="ds-text-secondary-brand font-extrabold underline-offset-4 hover:underline"
            >
              {t("login.createAccountLink")}
            </Link>
          </p>
          <button
            type="button"
            onClick={() => setForgotOpen(true)}
            className="ds-text-secondary hover:ds-text-primary text-xs font-medium underline-offset-4 hover:underline"
          >
            {t("login.forgotPassword")}
          </button>
        </div>
      </form>

      <ForgotPasswordDialog
        open={forgotOpen}
        onOpenChange={setForgotOpen}
        defaultEmail={watch("email")}
      />
    </>
  );
}
