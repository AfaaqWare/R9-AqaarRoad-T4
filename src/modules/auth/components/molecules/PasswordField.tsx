"use client";

import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import { AuthErrorMessage } from "@/modules/auth/components/atoms/AuthErrorMessage";
import { AuthLabel } from "@/modules/auth/components/atoms/AuthLabel";
import InputForm from "@/modules/auth/components/atoms/InputForm";
import { PasswordStrengthBar } from "@/modules/auth/register/components/atoms/PasswordStrengthBar";
import type { PasswordFieldProps } from "@/modules/auth/types/auth.types";

export function PasswordField({
  id,
  label,
  showLabel,
  hideLabel,
  error,
  strengthLabel,
  strengthPassword = "",
  showStrength = false,
  className,
  ...inputProps
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <AuthLabel htmlFor={id}>{label}</AuthLabel>

      <div className="relative">
        <InputForm
          id={id}
          type={isVisible ? "text" : "password"}
          aria-invalid={Boolean(error) || undefined}
          className={cn(
            "h-11 w-full border-transparent ps-4 pe-11 py-0 md:h-11 md:w-full [&::-ms-clear]:hidden [&::-ms-reveal]:hidden",
            error && "ds-border-error focus:ds-border-error",
            className,
          )}
          {...inputProps}
        />

        <button
          type="button"
          onClick={() => setIsVisible((prev) => !prev)}
          aria-label={isVisible ? hideLabel : showLabel}
          className="ds-text-disabled hover:ds-text-primary focus-visible:ring-ring absolute inset-y-0 end-3 my-auto flex size-7 cursor-pointer items-center justify-center rounded-md ds-transition-fast focus-visible:ring-2 focus-visible:outline-none"
        >
          {isVisible ? (
            <EyeIcon className="size-4" aria-hidden="true" />
          ) : (
            <EyeOffIcon className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {showStrength && strengthLabel && (
        <PasswordStrengthBar
          password={strengthPassword}
          label={strengthLabel}
          className="pt-1"
        />
      )}

      <AuthErrorMessage message={error} />
    </div>
  );
}
