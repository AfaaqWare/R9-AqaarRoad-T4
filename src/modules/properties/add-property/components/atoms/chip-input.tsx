import type { ComponentProps } from "react";

type ChipInputProps = Omit<ComponentProps<"input">, "type"> & {
  type: "radio" | "checkbox";
  label: string;
};

export function ChipInput({ label, ...props }: ChipInputProps) {
  return (
    <label className="cursor-pointer">
      <input {...props} className="peer sr-only" />
      <span className="block rounded-xl ds-bg-primary-300 px-6 py-3 text-sm font-bold ds-text-primary transition-colors peer-checked:ds-bg-secondary peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-(--color-primary)/40">
        {label}
      </span>
    </label>
  );
}