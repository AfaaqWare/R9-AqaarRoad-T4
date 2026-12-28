"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { AuthErrorMessage } from "@/modules/auth/components/atoms/AuthErrorMessage";
import { AuthFormField } from "@/modules/auth/components/molecules/AuthFormField";
import { PasswordField } from "@/modules/auth/components/molecules/PasswordField";
import { useLoginForm } from "@/modules/auth/login/hooks/useLoginForm";
import { Button } from "@/shared/components/ui/button";

export function LoginForm() {
  const t = useTranslations("auth.login");
  const { form, getFieldError, onSubmit, isPending, apiError } = useLoginForm();
  const { register } = form;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <AuthErrorMessage message={apiError} variant="banner" />

      <AuthFormField
        id="login-email"
        type="email"
        label={t("emailLabel")}
        placeholder={t("emailPlaceholder")}
        autoComplete="email"
        dir="ltr"
        className="text-start"
        error={getFieldError("email")}
        {...register("email")}
      />

      <PasswordField
        id="login-password"
        label={t("passwordLabel")}
        placeholder="••••••••"
        autoComplete="current-password"
        showLabel={t("showPassword")}
        hideLabel={t("hidePassword")}
        error={getFieldError("password")}
        {...register("password")}
      />

      <Button
        type="submit"
        variant="secondary"
        size="xl"
        disabled={isPending}
        className="w-full hover:ds-text-primary"
      >
        {isPending ? t("submitting") : t("submit")}
      </Button>

      <div className="flex flex-col items-center gap-3 pt-2">
        <p className="text-center text-sm font-medium text-foreground sm:text-base">
          {t("noAccountPrompt")}{" "}
          <Link
            href="/register"
            className="font-extrabold text-foreground underline-offset-4 hover:underline"
          >
            {t("createAccountLink")}
          </Link>
        </p>

        <Link
          href="/forgot-password"
          className="text-xs font-semibold text-[var(--color-text-gold)] underline-offset-4 hover:underline"
        >
          {t("forgotPassword")}
        </Link>
      </div>
    </form>
  );
}