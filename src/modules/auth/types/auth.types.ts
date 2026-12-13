import type { ComponentProps } from "react";

export type UserRole = "buyer" | "seller";

/** Request payload matching POST /api/Auth/register (`RegisterRequestDto`). */
export interface RegisterRequestDto {
  userName: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  nationalId: string;
  role: UserRole;
}

/** Client-side registration form values including the local terms agreement flag. */
export interface RegisterFormValues extends RegisterRequestDto {
  acceptTerms: boolean;
}

/** Success payload returned on 201 Created (`RegisterResponseDto`). */
export interface RegisterResponseDto {
  userId: string;
  email: string;
  message: string;
}

/** ASP.NET Core ProblemDetails / ValidationProblemDetails error payload. */
export interface AspNetProblemDetails {
  type?: string | null;
  title?: string | null;
  status?: number | string | null;
  detail?: string | null;
  instance?: string | null;
  errors?: Record<string, string[] | string>;
}

/** Structured result returned after parsing a registration API failure. */
export interface ParsedRegisterError {
  fieldErrors: Partial<Record<keyof RegisterFormValues, string>>;
  formMessage: string | null;
}

/** Options accepted by the `useRegister` hook. */
export interface UseRegisterOptions {
  defaultRole?: UserRole;
  onSuccess?: (data: RegisterResponseDto) => void;
}

export type AuthLabelProps = ComponentProps<"label">;

export interface AuthInputProps extends ComponentProps<"input"> {
  hasError?: boolean;
}

export interface AuthErrorMessageProps {
  message?: string | null;
  variant?: "inline" | "banner";
  className?: string;
}

export interface PasswordStrengthBarProps {
  password: string;
  label: string;
  className?: string;
}

export interface AuthFormFieldProps extends AuthInputProps {
  id: string;
  label: string;
  error?: string;
  containerClassName?: string;
}

export interface PhoneNumberFieldProps extends AuthInputProps {
  id: string;
  label: string;
  countryCodeAriaLabel: string;
  countryCode?: string;
  error?: string;
}

export interface PasswordFieldProps extends Omit<AuthInputProps, "type"> {
  id: string;
  label: string;
  showLabel: string;
  hideLabel: string;
  error?: string;
  strengthLabel?: string;
  strengthPassword?: string;
  showStrength?: boolean;
}

export interface RoleSelectorFieldProps {
  label: string;
  value: UserRole;
  onChange: (role: UserRole) => void;
  buyerLabel: string;
  sellerLabel: string;
  error?: string;
}

export interface SocialAuthSectionProps {
  orLabel: string;
  googleLabel: string;
  appleLabel: string;
  hasAccountPrompt: string;
  loginLabel: string;
}
