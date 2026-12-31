"use client";

import { type ComponentProps, useId } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textareaVariants = cva("w-full border focus:outline-none", {
  variants: {
    variant: {
      default:
        "ds-bg-form ds-border-alt rounded-lg px-3.5 py-2.5 text-sm focus:ds-border-focus",
      property:
        "rounded-(--radius-control) border-(--color-border-input) bg-(--color-bg-input) px-4 py-3 text-sm text-(--color-text-title) placeholder:text-(--color-text-placeholder) focus-visible:ring-2 focus-visible:ring-(--color-border-input) aria-invalid:border-(--color-error)",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export default function TextareaForm({
  label,
  labelClassName,
  wrapperClassName,
  className,
  id,
  variant,
  ...props
}: ComponentProps<"textarea"> &
  VariantProps<typeof textareaVariants> & {
    label?: string;
    labelClassName?: string;
    wrapperClassName?: string;
  }) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;

  return (
    <div className={cn("flex w-full flex-col gap-1.5", wrapperClassName)}>
      {label && (
        <label htmlFor={textareaId} className={cn("text-sm font-medium", labelClassName)}>
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={cn(textareaVariants({ variant }), className)}
        {...props}
      />
    </div>
  );
}
