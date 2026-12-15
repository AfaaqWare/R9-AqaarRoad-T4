"use client";

import { useTranslations } from "next-intl";
import { useWatch } from "react-hook-form";
import { CheckIcon } from "@/assets/icons/icons";
import { AuthErrorMessage } from "@/modules/auth/components/atoms/AuthErrorMessage";
import { AuthFormField } from "@/modules/auth/components/molecules/AuthFormField";
import { PasswordField } from "@/modules/auth/components/molecules/PasswordField";
import { PhoneNumberField } from "@/modules/auth/register/components/molecules/PhoneNumberField";
import { SocialAuthSection } from "@/modules/auth/components/molecules/SocialAuthSection";
import { RoleSelectorField } from "@/modules/auth/register/components/molecules/RoleSelectorField";
import { useRegisterForm } from "@/modules/auth/register/hooks/useRegisterForm";
import { Button } from "@/shared/components/ui/button";

// Renders the complete registration form integrated with useRegisterForm and design tokens.
export function RegisterForm() {
  const t = useTranslations("auth.register");
  const {
    form,
    getFieldError,
    setDialCode,
    onSubmit,
    isPending,
    isSuccess,
    data,
    apiError,
  } = useRegisterForm();

  const { register, control, setValue } = form;

  const passwordValue = useWatch({ control, name: "password" });
  const selectedRole = useWatch({ control, name: "role" });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <AuthErrorMessage message={apiError} variant="banner" />

      {isSuccess && data && (
        <div
          role="status"
          className="rounded-lg border border-current ds-bg-success-soft px-4 py-3 text-start ds-text-success"
        >
          <p className="text-sm font-bold">{t("successTitle")}</p>
          <p className="mt-1 text-xs font-medium">
            {t("successDescription", { email: data.email })}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <AuthFormField
          id="register-firstName"
          label={t("firstNameLabel")}
          placeholder={t("firstNamePlaceholder")}
          autoComplete="given-name"
          error={getFieldError("firstName")}
          {...register("firstName")}
        />

        <AuthFormField
          id="register-lastName"
          label={t("lastNameLabel")}
          placeholder={t("lastNamePlaceholder")}
          autoComplete="family-name"
          error={getFieldError("lastName")}
          {...register("lastName")}
        />
      </div>

      <AuthFormField
        id="register-userName"
        label={t("usernameLabel")}
        placeholder={t("usernamePlaceholder")}
        autoComplete="username"
        error={getFieldError("userName")}
        {...register("userName")}
      />

      <AuthFormField
        id="register-nationalId"
        label={t("nationalIdLabel")}
        placeholder={t("nationalIdPlaceholder")}
        inputMode="numeric"
        maxLength={14}
        error={getFieldError("nationalId")}
        {...register("nationalId")}
      />

      <AuthFormField
        id="register-email"
        type="email"
        label={t("emailLabel")}
        placeholder={t("emailPlaceholder")}
        autoComplete="email"
        dir="ltr"
        className="text-start"
        error={getFieldError("email")}
        {...register("email")}
      />

      <PhoneNumberField
        id="register-phoneNumber"
        label={t("phoneLabel")}
        countryCodeAriaLabel={t("countryCodeAria")}
        onDialCodeChange={setDialCode}
        autoComplete="tel-national"
        error={getFieldError("phoneNumber")}
        {...register("phoneNumber")}
      />

      <RoleSelectorField
        label={t("roleLabel")}
        value={selectedRole}
        onChange={(role) =>
          setValue("role", role, { shouldValidate: true, shouldTouch: true })
        }
        buyerLabel={t("roles.buyer")}
        sellerLabel={t("roles.seller")}
        error={getFieldError("role")}
      />

      <PasswordField
        id="register-password"
        label={t("passwordLabel")}
        placeholder="••••••••"
        autoComplete="new-password"
        showLabel={t("showPassword")}
        hideLabel={t("hidePassword")}
        showStrength
        strengthLabel={t("passwordStrength")}
        strengthPassword={passwordValue}
        error={getFieldError("password")}
        {...register("password")}
      />

      <PasswordField
        id="register-confirmPassword"
        label={t("confirmPasswordLabel")}
        placeholder="••••••••"
        autoComplete="new-password"
        showLabel={t("showConfirmPassword")}
        hideLabel={t("hideConfirmPassword")}
        error={getFieldError("confirmPassword")}
        {...register("confirmPassword")}
      />

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="register-acceptTerms"
          className="flex cursor-pointer items-center gap-2.5 select-none"
        >
          <span className="relative inline-flex size-4 shrink-0 items-center justify-center">
            <input
              id="register-acceptTerms"
              type="checkbox"
              className="peer size-4 cursor-pointer appearance-none rounded-[4px] border ds-border-secondary bg-transparent checked:ds-bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              {...register("acceptTerms")}
            />
            <CheckIcon
              aria-hidden="true"
              className="pointer-events-none absolute size-3 text-secondary-foreground opacity-0 peer-checked:opacity-100"
            />
          </span>

          <span className="text-xs font-medium ds-text-secondary sm:text-sm">
            {t("acceptTerms")}
          </span>
        </label>

        <AuthErrorMessage message={getFieldError("acceptTerms")} />
      </div>

      <Button
        type="submit"
        variant="secondary"
        disabled={isPending}
        className="mt-2 h-11 w-full rounded-lg text-sm font-bold sm:text-base"
      >
        {isPending ? t("submitting") : t("submit")}
      </Button>

      <SocialAuthSection
        orLabel={t("orDivider")}
        googleLabel={t("googleButton")}
        appleLabel={t("appleButton")}
        hasAccountPrompt={t("hasAccountPrompt")}
        loginLabel={t("loginLink")}
      />
    </form>
  );
}
