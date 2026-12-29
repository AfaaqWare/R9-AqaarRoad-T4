import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type TextFieldProps = ComponentProps<"input"> & { label: string };

export function TextField({ label, className, ...props }: TextFieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-bold ds-text-primary">{label}</span>
      <input
        {...props}
        className={cn(
          "h-12 rounded-xl ds-bg-primary-300 px-4 text-sm outline-none placeholder:ds-text-disabled focus:ring-2 focus:ring-(--color-primary)/40",
          className,
        )}
      />
    </label>
  );
}