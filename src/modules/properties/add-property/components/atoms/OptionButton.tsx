import { cn } from "@/lib/utils";
import type { OptionButtonProps } from "@/modules/properties/types/types";

export function OptionButton({
  label,
  selected,
  onClick,
  className,
}: OptionButtonProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        "flex h-12 w-full min-w-[140px] cursor-pointer items-center justify-center rounded-(--radius-control) border px-6 py-3 text-base leading-5 font-bold ds-text-blue-dark-hover ds-transition-fast focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:min-w-[210px]",
        selected
          ? "border-2 ds-border-gold-dark-hover ds-bg-primary-300 ds-shadow-sm"
          : "border-transparent ds-bg hover:ds-bg-primary-200",
        className,
      )}
    >
      {label}
    </button>
  );
}
