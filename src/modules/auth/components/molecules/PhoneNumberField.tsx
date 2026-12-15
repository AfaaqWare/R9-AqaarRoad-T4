import { cn } from "@/lib/utils";
import { AuthErrorMessage } from "@/modules/auth/components/atoms/AuthErrorMessage";
import { AuthLabel } from "@/modules/auth/components/atoms/AuthLabel";
import InputForm from "@/modules/auth/components/atoms/InputForm";
import type { PhoneNumberFieldProps } from "@/modules/auth/types/auth.types";

export function PhoneNumberField({
  id,
  label,
  countryCodeAriaLabel,
  countryCode = "+20",
  error,
  className,
  ...inputProps
}: PhoneNumberFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <AuthLabel htmlFor={id}>{label}</AuthLabel>

      <div className="flex items-center gap-3">
        <span
          dir="ltr"
          aria-label={countryCodeAriaLabel}
          className="inline-flex h-11 min-w-[76px] shrink-0 items-center justify-center rounded-lg ds-bg-form px-4 text-sm font-semibold ds-text-secondary select-none"
        >
          {countryCode}
        </span>

        <InputForm
          id={id}
          type="tel"
          inputMode="tel"
          dir="ltr"
          aria-invalid={Boolean(error) || undefined}
          className={cn(
            "h-11 w-full border-transparent px-4 py-0 text-start md:h-11 md:w-full",
            error && "ds-border-error focus:ds-border-error",
            className,
          )}
          {...inputProps}
        />
      </div>

      <AuthErrorMessage message={error} />
    </div>
  );
}
