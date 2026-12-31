
"use client";

import { type ComponentProps, useId } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const inputVariants = cva("border focus:outline-none", {
  variants: {
    variant: {
      default:
        "md:w-[520px] md:h-[60px] w-[330px] ds-bg-form ds-border-alt rounded-lg px-3.5 py-2.5 text-sm focus:ds-border-focus",
      property:
        "h-11.5 w-full rounded-(--radius-control) border-(--color-border-input)! bg-(--color-bg-input)! px-4 text-sm text-(--color-text-title) placeholder:text-(--color-text-placeholder) focus-visible:ring-2 focus-visible:ring-(--color-border-input) aria-invalid:border-(--color-error)",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export default function InputForm({
  label,
  labelClassName,
  wrapperClassName,
  className,
  id,
  variant,
  ...props
}: ComponentProps<"input"> &
  VariantProps<typeof inputVariants> & {
    label?: string;
    labelClassName?: string;
    wrapperClassName?: string;
  }) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className={cn("text-sm font-medium", labelClassName)}>
          {label}
        </label>
      )}
      <input id={inputId} className={cn(inputVariants({ variant }), className)} {...props} />
    </div>
  );
}