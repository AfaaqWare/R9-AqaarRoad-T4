"use client";

import { cva } from "class-variance-authority";
import { ChevronDown } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import { Icon } from "@/shared/components/atoms/Icon";
import type { SelectFieldProps } from "@/shared/types/types";

const selectFieldVariants = cva(
  "focus:ds-bg-card focus:ds-border-focus focus:ring-ring ds-transition-fast h-12 w-full cursor-pointer appearance-none rounded-lg border text-sm font-medium focus:ring-2 focus:outline-none",
  {
    variants: {
      variant: {
        default: "ds-bg-surface-light ds-text-secondary-brand border-transparent ps-4 pe-10",
        filter: "ds-bg-surface-light ds-border-primary ps-10 pe-4 text-(--color-text-gold)",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const selectIconVariants = cva("pointer-events-none absolute top-1/2 -translate-y-1/2", {
  variants: {
    variant: {
      default: "text-primary inset-e-3",
      filter: "inset-s-3 text-(--color-text-gold)",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export function SelectField<T extends string = string>({
  id,
  label,
  value,
  placeholder,
  options,
  onChange,
  variant = "default",
  className,
}: SelectFieldProps<T>) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className={cn(
          "ds-text-secondary-brand text-xs sm:text-sm",
          variant === "filter" ? "font-semibold" : "font-medium"
        )}
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={e => onChange(e.target.value as T | "")}
          className={selectFieldVariants({ variant })}
        >
          <option value="" className="ds-bg-card ds-text-primary">
            {placeholder}
          </option>
          {options.map(option => (
            <option key={option.value} value={option.value} className="ds-bg-card ds-text-primary">
              {option.label}
            </option>
          ))}
        </select>
        <Icon icon={ChevronDown} size="md" className={selectIconVariants({ variant })} />
      </div>
    </div>
  );
}
