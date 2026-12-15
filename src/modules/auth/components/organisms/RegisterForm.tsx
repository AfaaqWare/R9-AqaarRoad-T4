"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/lib/utils";
import {
  useRegisterMutation,
  useRegistrationRoles,
} from "../../hooks/useAuthMutations";
import { formatEgyptianPhone, parseAuthError } from "../../utils/authHelpers";
import { AuthFieldError } from "../atoms/AuthFieldError";
import { PasswordInput } from "../atoms/PasswordInput";
import { PhoneInput } from "../atoms/PhoneInput";

interface RegisterFormValues {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  phoneNumber: string;
  nationalId: string;
  role: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

const VALID_REGISTER_FIELDS = new Set<keyof RegisterFormValues>([
  "firstName",
  "lastName",
  "userName",
  "email",
  "phoneNumber",
  "nationalId",
  "role",
  "password",
  "confirmPassword",
]);

const KNOWN_ROLES = ["Buyer", "Seller", "Broker", "Developer"] as const;

export function RegisterForm() {
  const t = useTranslations("auth");
  const registerMutation = useRegisterMutation();
  const { data: roles = ["Buyer"] } = useRegistrationRoles();

  const schema: yup.ObjectSchema<RegisterFormValues> = yup
    .object({
      firstName: yup
        .string()
        .trim()
        .required(t("validation.firstNameRequired")),
      lastName: yup.string().trim().required(t("validation.lastNameRequired")),
      userName: yup
        .string()
        .trim()
        .required(t("validation.usernameRequired"))
        .min(3, t("validation.usernameMin")),
      email: yup
        .string()
        .trim()
        .required(t("validation.emailRequired"))
        .email(t("validation.emailInvalid")),
      phoneNumber: yup
        .string()
        .trim()
        .required(t("validation.phoneRequired"))
        .test(
          "egypt-phone",
          t("validation.phoneInvalid"),
          (val: string | undefined) => {
            if (!val) return false;
            const formatted = formatEgyptianPhone(val);
            return /^\+201[0125]\d{8}$/.test(formatted);
          },
        ),
      nationalId: yup
        .string()
        .trim()
        .required(t("validation.nationalIdRequired"))
        .matches(/^\d{14}$/, t("validation.nationalIdInvalid")),
      role: yup.string().required(t("validation.roleRequired")),
      password: yup
        .string()
        .required(t("validation.passwordRequired"))
        .min(8, t("validation.passwordMinRegister")),
      confirmPassword: yup
        .string()
        .required(t("validation.confirmPasswordRequired"))
        .oneOf([yup.ref("password")], t("validation.passwordsMismatch")),
      acceptTerms: yup
        .boolean()
        .oneOf([true], t("validation.acceptTermsRequired"))
        .required(),
    })
    .required();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      userName: "",
      email: "",
      phoneNumber: "",
      nationalId: "",
      role: roles[0] ?? "Buyer",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await registerMutation.mutateAsync({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        userName: values.userName.trim(),
        email: values.email.trim(),
        phoneNumber: formatEgyptianPhone(values.phoneNumber),
        nationalId: values.nationalId.trim(),
        role: values.role,
        password: values.password,
        confirmPassword: values.confirmPassword,
      });
    } catch (error: unknown) {
      const parsed = parseAuthError(error, t("errors.generic"));
      for (const [field, message] of Object.entries(parsed.fieldErrors)) {
        if (VALID_REGISTER_FIELDS.has(field as keyof RegisterFormValues)) {
          setError(field as keyof RegisterFormValues, {
            type: "server",
            message,
          });
        }
      }
    }
  };

  const getRoleLabel = (role: string) => {
    return (KNOWN_ROLES as readonly string[]).includes(role)
      ? t(`register.roles.${role}`)
      : role;
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="reg-firstName"
            className="ds-text-primary text-start text-sm font-medium"
          >
            {t("register.firstNameLabel")}
          </label>
          <input
            id="reg-firstName"
            type="text"
            autoComplete="given-name"
            placeholder={t("register.firstNamePlaceholder")}
            aria-invalid={Boolean(errors.firstName)}
            className={cn(
              "ds-bg-form ds-border-alt focus:ds-border-focus h-12 w-full rounded-lg border px-3.5 text-sm focus:outline-none",
              errors.firstName && "border-destructive",
            )}
            {...register("firstName")}
          />
          <AuthFieldError message={errors.firstName?.message} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="reg-lastName"
            className="ds-text-primary text-start text-sm font-medium"
          >
            {t("register.lastNameLabel")}
          </label>
          <input
            id="reg-lastName"
            type="text"
            autoComplete="family-name"
            placeholder={t("register.lastNamePlaceholder")}
            aria-invalid={Boolean(errors.lastName)}
            className={cn(
              "ds-bg-form ds-border-alt focus:ds-border-focus h-12 w-full rounded-lg border px-3.5 text-sm focus:outline-none",
              errors.lastName && "border-destructive",
            )}
            {...register("lastName")}
          />
          <AuthFieldError message={errors.lastName?.message} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="reg-userName"
          className="ds-text-primary text-start text-sm font-medium"
        >
          {t("register.usernamePlaceholder")}
        </label>
        <input
          id="reg-userName"
          type="text"
          autoComplete="username"
          placeholder={t("register.usernamePlaceholder")}
          aria-invalid={Boolean(errors.userName)}
          className={cn(
            "ds-bg-form ds-border-alt focus:ds-border-focus h-12 w-full rounded-lg border px-3.5 text-sm focus:outline-none",
            errors.userName && "border-destructive",
          )}
          {...register("userName")}
        />
        <AuthFieldError message={errors.userName?.message} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="reg-email"
          className="ds-text-primary text-start text-sm font-medium"
        >
          {t("register.emailLabel")}
        </label>
        <input
          id="reg-email"
          type="email"
          autoComplete="email"
          placeholder={t("register.emailPlaceholder")}
          aria-invalid={Boolean(errors.email)}
          className={cn(
            "ds-bg-form ds-border-alt focus:ds-border-focus h-12 w-full rounded-lg border px-3.5 text-sm focus:outline-none",
            errors.email && "border-destructive",
          )}
          {...register("email")}
        />
        <AuthFieldError message={errors.email?.message} />
      </div>

      <PhoneInput
        label={t("register.phoneLabel")}
        countryCodeAria={t("register.countryCodeAria")}
        placeholder="10XXXXXXXX"
        error={errors.phoneNumber?.message}
        {...register("phoneNumber")}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="reg-nationalId"
            className="ds-text-primary text-start text-sm font-medium"
          >
            {t("register.nationalIdLabel")}
          </label>
          <input
            id="reg-nationalId"
            type="text"
            inputMode="numeric"
            maxLength={14}
            placeholder={t("register.nationalIdPlaceholder")}
            aria-invalid={Boolean(errors.nationalId)}
            className={cn(
              "ds-bg-form ds-border-alt focus:ds-border-focus h-12 w-full rounded-lg border px-3.5 text-sm focus:outline-none",
              errors.nationalId && "border-destructive",
            )}
            {...register("nationalId")}
          />
          <AuthFieldError message={errors.nationalId?.message} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="reg-role"
            className="ds-text-primary text-start text-sm font-medium"
          >
            {t("register.roleLabel")}
          </label>
          <select
            id="reg-role"
            aria-invalid={Boolean(errors.role)}
            className={cn(
              "ds-bg-form ds-border-alt focus:ds-border-focus h-12 w-full rounded-lg border px-3.5 text-sm focus:outline-none",
              errors.role && "border-destructive",
            )}
            {...register("role")}
          >
            {roles.map((role: string) => (
              <option key={role} value={role}>
                {getRoleLabel(role)}
              </option>
            ))}
          </select>
          <AuthFieldError message={errors.role?.message} />
        </div>
      </div>

      <PasswordInput
        label={t("register.passwordLabel")}
        autoComplete="new-password"
        showLabel={t("register.showPassword")}
        hideLabel={t("register.hidePassword")}
        error={errors.password?.message}
        {...register("password")}
      />

      <PasswordInput
        label={t("register.confirmPasswordLabel")}
        autoComplete="new-password"
        showLabel={t("register.showConfirmPassword")}
        hideLabel={t("register.hideConfirmPassword")}
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      <div className="space-y-1">
        <label className="flex cursor-pointer items-center gap-2.5 text-xs sm:text-sm">
          <input
            type="checkbox"
            className="accent-secondary size-4 rounded"
            {...register("acceptTerms")}
          />
          <span className="ds-text-secondary">{t("register.acceptTerms")}</span>
        </label>
        <AuthFieldError message={errors.acceptTerms?.message} />
      </div>

      <Button
        type="submit"
        disabled={registerMutation.isPending}
        className="ds-bg-secondary text-secondary-foreground ds-shadow-sm h-12 w-full rounded-lg text-sm font-extrabold"
      >
        {registerMutation.isPending
          ? t("register.submitting")
          : t("register.submit")}
      </Button>

      <p className="ds-text-primary pt-2 text-center text-sm font-medium">
        {t("register.hasAccountPrompt")}{" "}
        <Link
          href="/login"
          className="ds-text-secondary-brand font-extrabold underline-offset-4 hover:underline"
        >
          {t("register.loginLink")}
        </Link>
      </p>
    </form>
  );
}
