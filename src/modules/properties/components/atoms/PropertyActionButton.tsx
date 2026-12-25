import { ArrowLeftIcon } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import type { PropertyActionButtonProps } from "@/modules/properties/types/types";
import { Button } from "@/shared/components/ui/button";

// Shared action button for property wizard steps with the animated hover state.
export function PropertyActionButton({
  label,
  type = "button",
  onClick,
  disabled,
  showArrow = true,
  className,
}: PropertyActionButtonProps) {
  return (
    <Button
      type={type}
      variant= "navygold"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "group/next h-12 min-w-35.5 gap-0 rounded-(--radius-control) px-8 py-3 text-base leading-6 font-bold",
        className,
      )}
    >
      <span>{label}</span>
      {showArrow && (
        <ArrowLeftIcon
          className="ms-2.5 size-5 shrink-0 transition-all duration-300 ease-out group-hover/next:ms-0 group-hover/next:w-0 group-hover/next:-translate-x-2 group-hover/next:opacity-0 ltr:rotate-180 ltr:group-hover/next:translate-x-2"
          aria-hidden="true"
        />
      )}
    </Button>
  );
}
