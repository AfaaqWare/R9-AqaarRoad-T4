import { cn } from "@/lib/utils";
import type { PropertyTypeCardProps } from "@/modules/properties/types/types";

export function PropertyTypeCard({
  name,
  value,
  label,
  icon,
  selected,
  onClick,
  className,
}: PropertyTypeCardProps) {
  return (
    <label
      className={cn(
        "flex min-h-[96px] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border p-4 text-center ds-text-blue-dark-hover ds-transition-fast has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:outline-none",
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
      <span aria-hidden="true" className="text-[30px] leading-[36px]">
        {icon}
      </span>
      <span className="text-xs leading-4 font-bold whitespace-nowrap">{label}</span>
    </label>
  );
}
