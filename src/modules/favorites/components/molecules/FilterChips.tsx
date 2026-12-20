import { cn } from "@/lib/utils"
import { Button } from "@/shared/components/ui/button"
import type { FilterChipsProps } from "@/modules/user/favorites/types/types"

function FilterChips<T extends string>({
  options,
  value,
  onValueChange,
  label,
  className,
}: FilterChipsProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "px-2 -mx-4 flex gap-2  sm:gap-7  overflow-x-auto pb-1 md:mx-0 md:overflow-visible md:px-0 md:pb-0",
        className
      )}
    >
      
      {options.map((option) => (
        <Button
          key={option.value}
          variant="chip"
          size="chip"
          aria-pressed={option.value === value}
          onClick={() => onValueChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  )
}

export { FilterChips }