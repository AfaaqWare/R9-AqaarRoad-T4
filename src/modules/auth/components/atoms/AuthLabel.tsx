import { cn } from "@/lib/utils";
import type { AuthLabelProps } from "@/modules/auth/types/auth.types";

export function AuthLabel({ className, children, ...props }: AuthLabelProps) {
  return (
    <label
      className={cn(
        "block text-start text-xs font-bold ds-text-secondary-brand sm:text-sm",
        className,
      )}
      {...props}
    >
      {children}
    </label>
  );
}
