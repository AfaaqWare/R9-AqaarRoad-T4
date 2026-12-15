"use client";

import "react-international-phone/style.css";
import { useMemo, useState } from "react";
import {
  CountrySelector,
  FlagImage,
  defaultCountries,
  parseCountry,
  type CountryIso2,
} from "react-international-phone";
import { ChevronDownIcon } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import { AuthErrorMessage } from "@/modules/auth/components/atoms/AuthErrorMessage";
import { AuthLabel } from "@/modules/auth/components/atoms/AuthLabel";
import InputForm from "@/modules/auth/components/atoms/InputForm";
import type { PhoneNumberFieldProps } from "@/modules/auth/types/auth.types";

const PREFERRED_COUNTRIES: CountryIso2[] = [
  "eg",
  "sa",
  "ae",
  "kw",
  "qa",
  "bh",
  "om",
  "jo",
];

// Renders a phone input with an interactive country flag and dial-code selector.
export function PhoneNumberField({
  id,
  label,
  countryCodeAriaLabel,
  defaultCountry = "eg",
  onDialCodeChange,
  error,
  className,
  ...inputProps
}: PhoneNumberFieldProps) {
  const [selectedCountry, setSelectedCountry] = useState<CountryIso2>(
    defaultCountry as CountryIso2,
  );

  const dialCode = useMemo(() => {
    const match = defaultCountries
      .map(parseCountry)
      .find((country) => country.iso2 === selectedCountry);
    return match ? `+${match.dialCode}` : "+20";
  }, [selectedCountry]);

  return (
    <div className="flex flex-col gap-2">
      <AuthLabel htmlFor={id}>{label}</AuthLabel>

      <div className="flex items-center gap-3">
        <div dir="ltr" className="shrink-0">
          <CountrySelector
            selectedCountry={selectedCountry}
            preferredCountries={PREFERRED_COUNTRIES}
            onSelect={(country) => {
              setSelectedCountry(country.iso2);
              onDialCodeChange?.(`+${country.dialCode}`);
            }}
            dropdownStyleProps={{
              className: "!z-50 !rounded-lg !border !ds-border !shadow-lg",
            }}
            renderButtonWrapper={({ rootProps }) => (
              <button
                type="button"
                {...rootProps}
                aria-label={`${countryCodeAriaLabel} (${dialCode})`}
                className="inline-flex h-11 min-w-[96px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-transparent ds-bg-form px-3 text-sm font-semibold ds-text-secondary ds-transition-fast hover:ds-bg-primary-200 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none select-none"
              >
                <FlagImage iso2={selectedCountry} size="20px" />
                <span>{dialCode}</span>
                <ChevronDownIcon
                  aria-hidden="true"
                  className="size-3.5 opacity-70"
                />
              </button>
            )}
          />
        </div>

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
