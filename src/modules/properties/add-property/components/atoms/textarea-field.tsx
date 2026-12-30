import type { ComponentProps } from "react";

type TextareaFieldProps = ComponentProps<"textarea"> & { label: string };

export function TextareaField({ label, ...props }: TextareaFieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-bold ds-text-primary">{label}</span>
      <textarea
        {...props}
        rows={4}
        className="resize-none rounded-xl border ds-border ds-bg-primary-300 p-4 text-sm outline-none placeholder:ds-text-disabled focus:ring-2 focus:ring-(--color-primary)/40"
      />
    </label>
  );
}