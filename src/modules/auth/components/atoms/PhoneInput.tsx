"use client";

import { forwardRef, useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { AuthFieldError } from "./AuthFieldError";

interface PhoneInputProps extends Omit<ComponentProps<"input">, "type"> {
  label?: string;
  error?: string;
  countryCodeAria: string;
}

export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  function PhoneInput(
    { label, error, countryCodeAria, className, id, ...props },
    ref,
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="ds-text-primary text-start text-sm font-medium"
          >
            {label}
          </label>
        )}
        <div className="flex w-full items-center gap-2.5" dir="ltr">
          <span
            aria-label={countryCodeAria}
            className="ds-bg-form ds-border-alt ds-text-secondary flex h-12 shrink-0 items-center justify-center rounded-lg border px-3.5 text-sm font-semibold select-none"
          >
            +20
          </span>
          <input
            ref={ref}
            id={inputId}
            type="tel"
            inputMode="numeric"
            aria-invalid={Boolean(error)}
            className={cn(
              "ds-bg-form ds-border-alt focus:ds-border-focus h-12 w-full rounded-lg border px-3.5 text-sm focus:outline-none",
              error && "border-destructive",
              className,
            )}
            {...props}
          />
        </div>
        <AuthFieldError message={error} />
      </div>
    );
  },
);
