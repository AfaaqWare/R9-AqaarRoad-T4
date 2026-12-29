import type { UseFormRegisterReturn } from "react-hook-form";
import { ChipInput } from "@/modules/properties/add-property/components/atoms/chip-input";

type ChipGroupProps = {
  title: string;
  type: "radio" | "checkbox";
  options: { value: string; label: string }[];
  registration: UseFormRegisterReturn;
};

export function ChipGroup({ title, type, options, registration }: ChipGroupProps) {
  return (
    <fieldset>
      <legend className="mb-3 font-bold ds-text-primary">{title}</legend>
      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <ChipInput
            key={option.value}
            type={type}
            value={option.value}
            label={option.label}
            {...registration}
          />
        ))}
      </div>
    </fieldset>
  );
}