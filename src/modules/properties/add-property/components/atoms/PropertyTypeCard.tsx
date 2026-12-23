import { cn } from "@/lib/utils";
import type { PropertyTypeCardProps } from "@/modules/properties/types/types";

export function PropertyTypeCard({
  label,
  icon: IconSvg,
  selected,
  onClick,
  className,
}: PropertyTypeCardProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        "flex min-h-[96px] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border p-4 text-center ds-text-blue-dark-hover ds-transition-fast focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        selected
          ? "border-2 ds-border-gold-dark-hover ds-bg-primary-300 ds-shadow-sm"
          : "border-transparent ds-bg hover:ds-bg-primary-200",
        className,
      )}
    >
      <IconSvg className="size-7 shrink-0" aria-hidden="true" strokeWidth={1.75} />
      <span className="text-xs leading-4 font-bold whitespace-nowrap">{label}</span>
    </button>
  );
}
