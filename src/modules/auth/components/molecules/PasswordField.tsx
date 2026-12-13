"use client";

import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "@/assets/icons/icons";
import { AuthErrorMessage } from "@/modules/auth/components/atoms/AuthErrorMessage";
import { AuthInput } from "@/modules/auth/components/atoms/AuthInput";
import { AuthLabel } from "@/modules/auth/components/atoms/AuthLabel";
import { PasswordStrengthBar } from "@/modules/auth/components/atoms/PasswordStrengthBar";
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
  ...inputProps
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <AuthLabel htmlFor={id}>{label}</AuthLabel>

      <div className="relative">
        <AuthInput
          id={id}
          type={isVisible ? "text" : "password"}
          hasError={Boolean(error)}
          className="pe-11"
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
