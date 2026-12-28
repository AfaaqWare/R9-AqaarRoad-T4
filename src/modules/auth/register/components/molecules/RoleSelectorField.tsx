import { cn } from "@/lib/utils";
import { AuthErrorMessage } from "@/modules/auth/components/atoms/AuthErrorMessage";
import { AuthLabel } from "@/modules/auth/components/atoms/AuthLabel";
import { ROLE_OPTIONS } from "@/modules/auth/register/utils/data";
import type { RoleSelectorFieldProps } from "@/modules/auth/types/auth.types";

export function RoleSelectorField({
  label,
  value,
  onChange,
  buyerLabel,
  sellerLabel,
  error,
}: RoleSelectorFieldProps) {
  const labels = { buyer: buyerLabel, seller: sellerLabel };

  return (
    <div className="flex flex-col gap-2">
      <AuthLabel>{label}</AuthLabel>

      <div
        role="radiogroup"
        aria-label={label}
        className="grid grid-cols-2 gap-3"
      >
        {ROLE_OPTIONS.map((option) => {
          const isSelected = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(option.value)}
              className={cn(
                "h-11 cursor-pointer rounded-lg border text-sm font-bold ds-transition-fast focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                isSelected
                  ? "ds-bg-secondary ds-border-secondary text-secondary-foreground ds-shadow-sm"
                  : "border-transparent ds-bg-form ds-text-secondary hover:ds-bg-primary-200",
              )}
            >
              {labels[option.labelKey]}
            </button>
          );
        })}
      </div>

      <AuthErrorMessage message={error} />
    </div>
  );
}
