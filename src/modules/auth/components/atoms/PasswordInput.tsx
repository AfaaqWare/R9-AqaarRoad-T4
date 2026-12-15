"use client";

import { forwardRef, useId, useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { AuthFieldError } from "./AuthFieldError";

interface PasswordInputProps extends Omit<ComponentProps<"input">, "type"> {
  label?: string;
  error?: string;
  showLabel: string;
  hideLabel: string;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    { label, error, showLabel, hideLabel, className, id, ...props },
    ref,
  ) {
    const [visible, setVisible] = useState(false);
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
        <div className="relative w-full">
          <input
            ref={ref}
            id={inputId}
            type={visible ? "text" : "password"}
            aria-invalid={Boolean(error)}
            className={cn(
              "ds-bg-form ds-border-alt focus:ds-border-focus h-12 w-full rounded-lg border ps-3.5 pe-11 text-sm focus:outline-none",
              error && "border-destructive",
              className,
            )}
            {...props}
          />
          <button
            type="button"
            onClick={() => setVisible((prev) => !prev)}
            aria-label={visible ? hideLabel : showLabel}
            className="ds-text-secondary hover:ds-text-primary ds-transition-fast absolute inset-y-0 end-0 flex items-center px-3 focus:outline-none"
          >
            {visible ? (
              <Eye className="size-4" />
            ) : (
              <EyeOff className="size-4" />
            )}
          </button>
        </div>
        <AuthFieldError message={error} />
      </div>
    );
  },
);
