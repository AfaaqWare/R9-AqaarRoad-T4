import { AuthErrorMessage } from "@/modules/auth/components/atoms/AuthErrorMessage";
import { AuthInput } from "@/modules/auth/components/atoms/AuthInput";
import { AuthLabel } from "@/modules/auth/components/atoms/AuthLabel";
import type { PhoneNumberFieldProps } from "@/modules/auth/types/auth.types";

export function PhoneNumberField({
  id,
  label,
  countryCodeAriaLabel,
  countryCode = "+20",
  error,
  ...inputProps
}: PhoneNumberFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <AuthLabel htmlFor={id}>{label}</AuthLabel>

      {/* Keeps the +20 box and phone input ordered naturally in both RTL and LTR. */}
      <div className="flex items-center gap-3">
       
        <AuthInput
          id={id}
          type="tel"
          inputMode="tel"
          dir="ltr"
          hasError={Boolean(error)}
          className="text-start"
          {...inputProps}
        />

         <span
          dir="ltr"
          aria-label={countryCodeAriaLabel}
          className="inline-flex h-11 min-w-[76px] shrink-0 items-center justify-center rounded-lg ds-bg-form px-4 text-sm font-semibold ds-text-secondary select-none"
        >
          {countryCode}
        </span>
      </div>

      <AuthErrorMessage message={error} />
    </div>
  );
}
