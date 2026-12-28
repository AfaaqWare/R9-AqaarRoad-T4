"use client";

import { ComponentProps, useId } from "react";
import { cn } from "@/lib/utils";

export default function InputForm({
  label,
  className,
  id,
  ...props
}: ComponentProps<"input"> & {
  label?: string;
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium">
          {label}
        </label>
      )}

      <input
        id={inputId}
        className={cn(
          " md:w-[520px] md:h-[60px] w-[330px] ds-bg-form  ds-border-alt rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ds-border-focus",
          className
        )}
        {...props}
      />
    </div>
  );
}

