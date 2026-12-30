import type { ComponentProps } from "react";

type SelectFieldProps = ComponentProps<"select"> & {
  label: string;
  placeholder: string;
};

export function SelectField({ label, placeholder, children, ...props }: SelectFieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-bold ds-text-primary">{label}</span>
      <select
        {...props}
        className="h-12 rounded-xl ds-bg-primary-300 px-4 text-sm outline-none focus:ring-2 focus:ring-(--color-primary)/40"
      >
        <option value="">{placeholder}</option>
        {children}
      </select>
    </label>
  );
}