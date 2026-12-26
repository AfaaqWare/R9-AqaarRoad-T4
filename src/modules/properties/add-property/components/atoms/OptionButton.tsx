import { cn } from "@/lib/utils";
import type { OptionButtonProps } from "@/modules/properties/types/types";

export function OptionButton({
  name,
  value,
  label,
  selected,
  onClick,
  className,
}: OptionButtonProps) {
  return (
    <label
      className={cn(
        "flex h-12 w-full min-w-[140px] cursor-pointer items-center justify-center rounded-(--radius-control) border px-6 py-3 text-base leading-5 font-bold ds-text-blue-dark-hover ds-transition-fast has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:outline-none sm:min-w-[210px]",
        selected
          ? "border-2 ds-border-gold-dark-hover ds-bg-primary-300 ds-shadow-sm"
          : "border-transparent ds-bg hover:ds-bg-primary-200",
        className,
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={selected}
        onChange={onClick}
        className="sr-only"
      />
      <span>{label}</span>
    </label>
  );
}
